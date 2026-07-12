import { Ionicons } from "@expo/vector-icons";
import { useRef, useState } from "react";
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

import CustomDateTimePickerModal from "../../components/CustomDateTimePickerModal";
import WeightMeter from "../../components/WeightMeter";
import { useStore } from "../../store/useStore";
import { darkColors, lightColors } from "../../theme/colors";
import { createStyles } from "./WeightScreen.styles";

const SCREEN_WIDTH = Dimensions.get("window").width;
const CHART_PADDING_LEFT = 50;
const VISIBLE_DAYS = 5;
const DAY_COLUMN_WIDTH =
  (SCREEN_WIDTH - 40 - CHART_PADDING_LEFT) / VISIBLE_DAYS;

export default function WeightScreen() {
  const {
    weightLogs,
    addWeightLog,
    deleteWeightLog,
    weightUnit,
    setWeightUnit,
    theme,
  } = useStore();
  const chartScrollViewRef = useRef(null);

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

  const handleUnitToggle = (selectedUnit) => {
    if (selectedUnit === localUnit) return;

    // UI state shifts first, decoupling mathematical background lag completely
    const convertedValue =
      selectedUnit === "kg" ? lbsToKg(currentValue) : kgToLbs(currentValue);
    setLocalUnit(selectedUnit);
    setCurrentValue(convertedValue);

    setTimeout(() => setWeightUnit(selectedUnit), 0);
  };

  const handleSave = () => {
    const targetKgValue =
      localUnit === "kg" ? currentValue : lbsToKg(currentValue);
    const selectedDateString = date.toDateString();
    const existingLogForDay = weightLogs.find(
      (log) => new Date(log.date).toDateString() === selectedDateString,
    );

    if (existingLogForDay) {
      Alert.alert("Entry Exists", "Update today's reading?", [
        { text: "Cancel", style: "cancel" },
        {
          text: "Overwrite",
          onPress: () =>
            addWeightLog(targetKgValue, date, existingLogForDay.id),
        },
      ]);
    } else {
      addWeightLog(targetKgValue, date);
    }
  };

  // Timeline Imputation
  const generateMonthlyRollingTimeline = () => {
    const timelineData = [];
    const timelineLabels = [];
    const todayIndex = 15;
    const now = new Date();

    for (let i = -15; i <= 14; i++) {
      const targetDay = new Date();
      targetDay.setDate(now.getDate() + i);
      timelineLabels.push(
        targetDay.toLocaleDateString(undefined, {
          month: "short",
          day: "numeric",
        }),
      );

      if (i > 0) {
        timelineData.push(null);
      } else {
        const preciseMatch = weightLogs.find(
          (log) =>
            new Date(log.date).toDateString() === targetDay.toDateString(),
        );
        if (preciseMatch) {
          timelineData.push(preciseMatch.weight);
        } else {
          const previousLogs = weightLogs.filter(
            (log) => new Date(log.date) < targetDay,
          );
          timelineData.push(
            previousLogs.length > 0
              ? previousLogs[previousLogs.length - 1].weight
              : localUnit === "kg"
                ? currentValue
                : lbsToKg(currentValue),
          );
        }
      }
    }

    const structuredDataset = timelineData.map((val) =>
      val === null
        ? 0
        : localUnit === "kg"
          ? parseFloat(val.toFixed(1))
          : parseFloat(kgToLbs(val).toFixed(1)),
    );

    return {
      labels: timelineLabels,
      datasets: [
        {
          data: structuredDataset,
          getDotColor: (v, i) =>
            i > todayIndex ? "transparent" : colors.secondary,
          renderDataPoints: (i) => i <= todayIndex,
        },
      ],
      todayIndex,
    };
  };

  const monthlyChartConfig = generateMonthlyRollingTimeline();
  const totalChartWidth = DAY_COLUMN_WIDTH * 30 + CHART_PADDING_LEFT;

  const chartConfigParams = {
    backgroundColor: colors.surface,
    backgroundGradientFrom: colors.surface,
    backgroundGradientTo: colors.surface,
    decimalPlaces: 1,
    color: (opacity = 1) => `rgba(187, 134, 252, ${opacity})`,
    labelColor: (opacity = 1) =>
      `rgba(${isDark ? "255, 255, 255" : "0, 0, 0"}, ${opacity})`,
    style: { borderRadius: 16 },
    propsForLabels: { dx: 15, fontWeight: "bold" },
    propsForDots: { r: "4", strokeWidth: "5", stroke: colors.secondary },
  };

  // Prepare local list data for the history segment below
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
        {/* --- 1. Log Weight Input Card --- */}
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

          {/* Key prop violently destroys race-condition unit bounces by fully destroying/rebuilding the instance tree */}
          <WeightMeter
            key={localUnit}
            value={currentValue}
            onValueChange={setCurrentValue}
            min={localUnit === "kg" ? 30 : 65}
            max={localUnit === "kg" ? 180 : 400}
            colors={colors}
          />

          <CustomDateTimePickerModal
            visible={showDatePicker}
            onClose={() => setShowDatePicker(false)}
            onConfirm={(t) => {
              setDate(new Date(t));
              setShowDatePicker(false);
            }}
            initialDate={date.getTime()}
            colors={colors}
          />

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Log</Text>
          </TouchableOpacity>
        </View>

        {/* --- 2. Chart Component --- */}
        <View style={[styles.chartContainer, { position: "relative" }]}>
          <Text style={styles.chartTitle}>
            Weight Trend ({localUnit.toUpperCase()})
          </Text>

          <ScrollView
            ref={chartScrollViewRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            decelerationRate="normal"
          >
            <LineChart
              data={monthlyChartConfig}
              width={totalChartWidth}
              height={220}
              chartConfig={chartConfigParams}
              bezier
              style={styles.chartCanvas} /* Applied canvas style here */
              decorator={() => null}
            />
          </ScrollView>
        </View>

        {/* --- 3. Restored Recent Logs History Segment --- */}
        <View style={styles.historyContainer}>
          <Text style={styles.historyTitle}>Recent Logs</Text>
          {displayLogsList.length > 0 ? (
            [...displayLogsList].reverse().map((log) => (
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
                  <Ionicons
                    name="trash-outline"
                    size={20}
                    color={colors.error}
                  />
                </TouchableOpacity>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>
              No logs yet. Add your first weight reading above!
            </Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
