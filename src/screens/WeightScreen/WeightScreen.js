import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import {
    Alert,
    Dimensions,
    Pressable,
    SafeAreaView,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { LineChart } from "react-native-chart-kit";

import WeightMeter from "../../components/WeightMeter";
import { useStore } from "../../store/useStore";
import { darkColors, lightColors } from "../../theme/colors";
import { createStyles } from "./WeightScreen.styles";

export default function WeightScreen() {
  const {
    weightLogs,
    addWeightLog,
    deleteWeightLog,
    weightUnit,
    setWeightUnit,
    theme,
  } = useStore();

  // 1. Decouple Local Toggle UI from Global Async Storage recalculation loops
  const [localUnit, setLocalUnit] = useState(weightUnit);
  const [currentValue, setCurrentValue] = useState(
    weightUnit === "kg" ? 70.0 : 154.0,
  );
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const isDark = theme === "dark";
  const colors = isDark ? darkColors : lightColors;
  const styles = createStyles(colors);

  const kgToLbs = (kg) => parseFloat((kg * 2.20462).toFixed(1));
  const lbsToKg = (lbs) => parseFloat((lbs / 2.20462).toFixed(1));

  // Handle Asynchronous Unit Conversion Processing in the background
  const handleUnitToggle = (selectedUnit) => {
    if (selectedUnit === localUnit) return;

    // UI responds instantly
    setLocalUnit(selectedUnit);

    // Defer heavy data recalculation loop to avoid freezing interactions
    setTimeout(() => {
      setWeightUnit(selectedUnit);
      setCurrentValue(
        selectedUnit === "kg" ? lbsToKg(currentValue) : kgToLbs(currentValue),
      );
    }, 16);
  };

  const handleSave = () => {
    const targetKgValue =
      localUnit === "kg" ? currentValue : lbsToKg(currentValue);

    // 2. Validate calendar date duplicates
    const selectedDateString = date.toDateString();
    const existingLogForDay = weightLogs.find(
      (log) => new Date(log.date).toDateString() === selectedDateString,
    );

    if (existingLogForDay) {
      Alert.alert(
        "Entry Already Exists",
        "You have already logged a weight reading for this day. Do you want to update it with your new reading?",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Overwrite",
            onPress: () =>
              addWeightLog(targetKgValue, date, existingLogForDay.id),
          },
        ],
      );
    } else {
      addWeightLog(targetKgValue, date);
    }
  };

  // 3. Imputation (Carry-Forward Line-Graph generation) over the last 7 distinct calendar days
  const generateImputedTimeline = () => {
    const timelineData = [];
    const timelineLabels = [];
    const now = new Date();

    for (let i = 6; i >= 0; i--) {
      const day = new Date();
      day.setDate(now.getDate() - i);
      const dayString = day.toDateString();

      timelineLabels.push(
        day.toLocaleDateString(undefined, { month: "short", day: "numeric" }),
      );

      const preciseMatch = weightLogs.find(
        (log) => new Date(log.date).toDateString() === dayString,
      );

      if (preciseMatch) {
        timelineData.push(preciseMatch.weight);
      } else {
        // Carry Forward: Locate closest previous chronologically recorded log entry
        const previousLogs = weightLogs.filter(
          (log) => new Date(log.date) < day,
        );
        if (previousLogs.length > 0) {
          timelineData.push(previousLogs[previousLogs.length - 1].weight);
        } else if (weightLogs.length > 0) {
          timelineData.push(weightLogs[0].weight); // Fallback to earliest recorded
        } else {
          timelineData.push(
            localUnit === "kg" ? currentValue : lbsToKg(currentValue),
          ); // Global fallback baseline
        }
      }
    }

    // Convert values to match selected metric preferences
    const displayDataset = timelineData.map((kgVal) =>
      localUnit === "kg"
        ? parseFloat(kgVal.toFixed(1))
        : parseFloat(kgToLbs(kgVal).toFixed(1)),
    );

    return { labels: timelineLabels, datasets: [{ data: displayDataset }] };
  };

  const imputedChartData = generateImputedTimeline();
  const displayLogsList = weightLogs.map((log) => ({
    ...log,
    displayWeight:
      localUnit === "kg"
        ? log.weight.toFixed(1)
        : kgToLbs(log.weight).toFixed(1),
  }));

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Log Weight</Text>

          <View style={styles.controlsRow}>
            <TouchableOpacity
              style={styles.datePickerBtn}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={styles.datePickerText}>
                {date.toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </Text>
            </TouchableOpacity>

            <View style={styles.pillToggleContainer}>
              <Pressable
                style={[
                  styles.pillButton,
                  localUnit === "kg" && styles.pillButtonActive,
                ]}
                onPress={() => handleUnitToggle("kg")}
              >
                <Text
                  style={[
                    styles.pillText,
                    localUnit === "kg" && styles.pillTextActive,
                  ]}
                >
                  KG
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.pillButton,
                  localUnit === "lbs" && styles.pillButtonActive,
                ]}
                onPress={() => handleUnitToggle("lbs")}
              >
                <Text
                  style={[
                    styles.pillText,
                    localUnit === "lbs" && styles.pillTextActive,
                  ]}
                >
                  LBS
                </Text>
              </Pressable>
            </View>
          </View>

          <Text style={styles.weightDisplayValue}>
            {currentValue.toFixed(1)}{" "}
            <Text style={{ fontSize: 16 }}>{localUnit}</Text>
          </Text>

          <WeightMeter
            value={currentValue}
            onValueChange={setCurrentValue}
            min={localUnit === "kg" ? 30 : 65}
            max={localUnit === "kg" ? 180 : 400}
            colors={colors}
          />

          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display="default"
              maximumDate={new Date()}
              onChange={(event, selectedDate) => {
                setShowDatePicker(false);
                if (selectedDate) setDate(selectedDate);
              }}
            />
          )}

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Log</Text>
          </TouchableOpacity>
        </View>

        {/* 4. Scrollable Weight Graph Window Wrapper Container */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Weight Trend ({localUnit.toUpperCase()})
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <LineChart
              data={imputedChartData}
              width={Math.max(Dimensions.get("window").width - 60, 480)} // Enforce scroll runway width bounds
              height={220}
              chartConfig={{
                backgroundColor: colors.surface,
                backgroundGradientFrom: colors.surface,
                backgroundGradientTo: colors.surface,
                decimalPlaces: 1,
                color: (opacity = 1) => `rgba(187, 134, 252, ${opacity})`,
                labelColor: (opacity = 1) =>
                  `rgba(${isDark ? "255, 255, 255" : "0, 0, 0"}, ${opacity})`,
                style: { borderRadius: 16 },
                propsForDots: {
                  r: "4",
                  strokeWidth: "2",
                  stroke: colors.secondary,
                },
              }}
              bezier
              style={styles.chart}
            />
          </ScrollView>
        </View>

        <View style={styles.historyContainer}>
          <Text style={styles.historyTitle}>Recent Logs</Text>
          {[...displayLogsList].reverse().map((log) => (
            <View key={log.id} style={styles.historyItem}>
              <View>
                <Text style={styles.historyDate}>
                  {new Date(log.date).toDateString()}
                </Text>
                <Text style={styles.historyWeight}>
                  {log.displayWeight} {localUnit}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => deleteWeightLog(log.id)}
                style={styles.deleteBtn}
              >
                <Ionicons name="trash-outline" size={20} color={colors.error} />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
