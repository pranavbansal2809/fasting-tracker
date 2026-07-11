import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import {
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { LineChart } from "react-native-chart-kit";

// Updated store import
import { SafeAreaView } from 'react-native';
import { useStore } from "../../store/useStore";

export default function WeightScreen() {
  const { weightLogs, addWeightLog, theme } = useStore();
  const [weightInput, setWeightInput] = useState("");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const isDark = theme === "dark";

  const handleSave = () => {
    if (!weightInput || isNaN(weightInput)) return;
    addWeightLog(weightInput, date);
    setWeightInput("");
    setDate(new Date());
  };

  const chartData = {
    labels:
      weightLogs.length > 0
        ? weightLogs
            .slice(-5)
            .map((log) =>
              new Date(log.date).toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
              }),
            )
        : ["No Data"],
    datasets: [
      {
        data:
          weightLogs.length > 0
            ? weightLogs.slice(-5).map((log) => log.weight)
            : [0],
      },
    ],
  };

  return (
    <ScrollView
      style={[styles.container, isDark ? styles.bgDark : styles.bgLight]}
      contentContainerStyle={styles.content}
    >
      <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
        <Text
          style={[
            styles.cardTitle,
            isDark ? styles.textDark : styles.textLight,
          ]}
        >
          Log Weight
        </Text>

        <View style={styles.inputRow}>
          <TextInput
            style={[
              styles.input,
              isDark ? styles.inputDark : styles.inputLight,
            ]}
            placeholder="0.0"
            placeholderTextColor="#888"
            keyboardType="numeric"
            value={weightInput}
            onChangeText={setWeightInput}
          />
          <Text style={styles.unitText}>lbs/kg</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.datePickerBtn,
            isDark ? styles.inputDark : styles.inputLight,
          ]}
          onPress={() => setShowDatePicker(true)}
        >
          <Text
            style={[
              styles.datePickerText,
              isDark ? styles.textDark : styles.textLight,
            ]}
          >
            {date.toDateString()}
          </Text>
        </TouchableOpacity>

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

      <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
        <Text
          style={[
            styles.cardTitle,
            isDark ? styles.textDark : styles.textLight,
          ]}
        >
          Weight Trend
        </Text>
        {weightLogs.length > 0 ? (
          <LineChart
            data={chartData}
            width={Dimensions.get("window").width - 60}
            height={220}
            chartConfig={{
              backgroundColor: isDark ? "#1E1E1E" : "#FFF",
              backgroundGradientFrom: isDark ? "#1E1E1E" : "#FFF",
              backgroundGradientTo: isDark ? "#1E1E1E" : "#FFF",
              decimalPlaces: 1,
              color: (opacity = 1) => `rgba(187, 134, 252, ${opacity})`,
              labelColor: (opacity = 1) =>
                isDark
                  ? `rgba(255, 255, 255, ${opacity})`
                  : `rgba(0, 0, 0, ${opacity})`,
              style: { borderRadius: 16 },
              propsForDots: { r: "4", strokeWidth: "2", stroke: "#BB86FC" },
            }}
            bezier
            style={styles.chart}
          />
        ) : (
          <Text style={styles.emptyText}>Log your weight to see trends.</Text>
        )}
      </View>

      <View style={styles.historyContainer}>
        <Text
          style={[
            styles.historyTitle,
            isDark ? styles.textDark : styles.textLight,
          ]}
        >
          Recent Logs
        </Text>
        {[...weightLogs].reverse().map((log) => (
          <View
            key={log.id}
            style={[
              styles.historyItem,
              isDark ? styles.cardDark : styles.cardLight,
            ]}
          >
            <Text style={styles.historyDate}>
              {new Date(log.date).toDateString()}
            </Text>
            <Text
              style={[
                styles.historyWeight,
                isDark ? styles.textDark : styles.textLight,
              ]}
            >
              {log.weight}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  bgDark: { backgroundColor: "#121212" },
  bgLight: { backgroundColor: "#F5F5F5" },
  content: { padding: 20 },
  card: { padding: 20, borderRadius: 15, marginBottom: 20 },
  cardDark: { backgroundColor: "#1E1E1E" },
  cardLight: {
    backgroundColor: "#FFF",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 15 },
  textDark: { color: "#FFF" },
  textLight: { color: "#000" },
  inputRow: { flexDirection: "row", alignItems: "center", marginBottom: 15 },
  input: {
    flex: 1,
    fontSize: 24,
    padding: 15,
    borderRadius: 10,
    textAlign: "center",
  },
  inputDark: { backgroundColor: "#2A2A2A", color: "#FFF" },
  inputLight: { backgroundColor: "#F0F0F0", color: "#000" },
  unitText: { color: "#888", fontSize: 18, marginLeft: 10 },
  datePickerBtn: {
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  datePickerText: { fontSize: 16 },
  saveButton: {
    backgroundColor: "#BB86FC",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  saveButtonText: { color: "#121212", fontWeight: "bold", fontSize: 16 },
  chart: { marginVertical: 8, borderRadius: 16 },
  emptyText: { color: "#888", textAlign: "center", marginVertical: 20 },
  historyContainer: { marginTop: 10 },
  historyTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  historyItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  historyDate: { color: "#888" },
  historyWeight: { fontWeight: "bold" },
});

import { darkColors, lightColors } from '../../theme/colors';
import { createStyles } from './WeightScreen.styles';

export default function WeightScreen() {
  const { weightLogs, addWeightLog, theme } = useStore();
  const [weightInput, setWeightInput] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const isDark = theme === 'dark';
  const colors = isDark ? darkColors : lightColors;
  const styles = createStyles(colors);

  const handleSave = () => {
    if (!weightInput || isNaN(weightInput)) return;
    addWeightLog(weightInput, date);
    setWeightInput('');
    setDate(new Date());
  };

  const chartData = {
    labels: weightLogs.length > 0 
      ? weightLogs.slice(-5).map(log => new Date(log.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }))
      : ['No Data'],
    datasets: [{ data: weightLogs.length > 0 ? weightLogs.slice(-5).map(log => log.weight) : [0] }]
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Log Weight</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="0.0"
              placeholderTextColor={colors.subtext}
              keyboardType="numeric"
              value={weightInput}
              onChangeText={setWeightInput}
            />
            <Text style={styles.unitText}>lbs/kg</Text>
          </View>

          <TouchableOpacity style={styles.datePickerBtn} onPress={() => setShowDatePicker(true)}>
            <Text style={styles.datePickerText}>{date.toDateString()}</Text>
          </TouchableOpacity>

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

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Weight Trend</Text>
          {weightLogs.length > 0 ? (
            <LineChart
              data={chartData}
              width={Dimensions.get('window').width - 60}
              height={220}
              chartConfig={{
                backgroundColor: colors.surface,
                backgroundGradientFrom: colors.surface,
                backgroundGradientTo: colors.surface,
                decimalPlaces: 1,
                color: (opacity = 1) => `rgba(187, 134, 252, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(${isDark ? '255, 255, 255' : '0, 0, 0'}, ${opacity})`,
                style: { borderRadius: 16 },
                propsForDots: { r: '4', strokeWidth: '2', stroke: colors.secondary }
              }}
              bezier
              style={styles.chart}
            />
          ) : (
            <Text style={styles.emptyText}>Log your weight to see trends.</Text>
          )}
        </View>

        <View style={styles.historyContainer}>
          <Text style={styles.historyTitle}>Recent Logs</Text>
          {[...weightLogs].reverse().map((log) => (
            <View key={log.id} style={styles.historyItem}>
              <Text style={styles.historyDate}>{new Date(log.date).toDateString()}</Text>
              <Text style={styles.historyWeight}>{log.weight}</Text>
            </View>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}