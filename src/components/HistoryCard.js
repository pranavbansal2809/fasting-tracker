import { StyleSheet, Text, View } from "react-native";
import { formatMsToHMS } from "../utils/timeFormatters";

export default function HistoryCard({ fastData, colors }) {
  const dateStr = fastData.endTime
    ? new Date(fastData.endTime).toLocaleDateString()
    : "Recent";
  const durationStr = fastData.durationMs
    ? formatMsToHMS(fastData.durationMs)
    : "Completed";

  return (
    <View style={[styles.card, { backgroundColor: colors.surface }]}>
      <Text style={[styles.date, { color: colors.text }]}>{dateStr}</Text>
      <Text style={[styles.duration, { color: colors.secondary }]}>
        {durationStr}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  date: { fontSize: 16, fontWeight: "500" },
  duration: { fontSize: 16, fontWeight: "bold" },
});
