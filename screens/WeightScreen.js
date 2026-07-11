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
import { useStore } from "../store/useStore";

export default function WeightScreen() {
  const { weightLogs, addWeightLog } = useStore();
  const [weightInput, setWeightInput] = useState("");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleSave = () => {
    if (!weightInput || isNaN(weightInput)) return;
    addWeightLog(weightInput, date);
    setWeightInput("");
    setDate(new Date());
  };

  // Prepare Chart Data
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
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Input Section */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Log Weight</Text>

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="0.0"
            placeholderTextColor="#888"
            keyboardType="numeric"
            value={weightInput}
            onChangeText={setWeightInput}
          />
          <Text style={styles.unitText}>lbs/kg</Text>
        </View>

        <TouchableOpacity
          style={styles.datePickerBtn}
          onPress={() => setShowDatePicker(true)}
        >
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

      {/* Chart Section */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Weight Trend</Text>
        {weightLogs.length > 0 ? (
          <LineChart
            data={chartData}
            width={Dimensions.get("window").width - 60}
            height={220}
            chartConfig={{
              backgroundColor: "#1E1E1E",
              backgroundGradientFrom: "#1E1E1E",
              backgroundGradientTo: "#1E1E1E",
              decimalPlaces: 1,
              color: (opacity = 1) => `rgba(187, 134, 252, ${opacity})`, // Purple accent
              labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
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

      {/* History List */}
      <View style={styles.historyContainer}>
        <Text style={styles.historyTitle}>Recent Logs</Text>
        {[...weightLogs].reverse().map((log) => (
          <View key={log.id} style={styles.historyItem}>
            <Text style={styles.historyDate}>
              {new Date(log.date).toDateString()}
            </Text>
            <Text style={styles.historyWeight}>{log.weight}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  content: { padding: 20 },
  card: {
    backgroundColor: "#1E1E1E",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  cardTitle: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  inputRow: { flexDirection: "row", alignItems: "center", marginBottom: 15 },
  input: {
    flex: 1,
    backgroundColor: "#2A2A2A",
    color: "#FFF",
    fontSize: 24,
    padding: 15,
    borderRadius: 10,
    textAlign: "center",
  },
  unitText: { color: "#888", fontSize: 18, marginLeft: 10 },
  datePickerBtn: {
    backgroundColor: "#2A2A2A",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  datePickerText: { color: "#FFF", fontSize: 16 },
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
  historyTitle: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  historyItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#1E1E1E",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  historyDate: { color: "#CCC" },
  historyWeight: { color: "#FFF", fontWeight: "bold" },
});
