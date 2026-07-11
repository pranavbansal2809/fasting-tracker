import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { formatMsToHMS } from "../utils/timeFormatters";

export default function HistoryCard({ fastData, colors, onDelete }) {
  const dateStr = fastData.endTime
    ? new Date(fastData.endTime).toLocaleDateString()
    : "Recent";
  const durationStr = fastData.durationMs
    ? formatMsToHMS(fastData.durationMs)
    : "Completed";

  return (
    <View style={[styles.card, { backgroundColor: colors.surface }]}>
      <View>
        <Text style={[styles.date, { color: colors.text }]}>{dateStr}</Text>
        <Text style={[styles.duration, { color: colors.secondary }]}>
          {durationStr} • Goal: {fastData.goal || 16}h
        </Text>
      </View>
      {onDelete && (
        <TouchableOpacity
          onPress={() => onDelete(fastData.id)}
          style={styles.deleteBtn}
        >
          <Ionicons name="trash-outline" size={20} color={colors.error} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  date: { fontSize: 16, fontWeight: "500", marginBottom: 4 },
  duration: { fontSize: 14, fontWeight: "bold" },
  deleteBtn: { padding: 8 },
});
