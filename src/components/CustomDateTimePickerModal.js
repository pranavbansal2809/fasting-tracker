import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

export default function CustomDateTimePickerModal({
  visible,
  onClose,
  onConfirm,
  initialDate,
  colors,
}) {
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    if (visible && initialDate) {
      setSelectedDate(new Date(initialDate));
    }
  }, [visible, initialDate]);

  // Restrict to Yesterday through Future
  const generateDateOptions = () => {
    const dates = [];
    const now = new Date();
    for (let i = -1; i <= 14; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() + i);
      dates.push(d);
    }
    return dates;
  };
  const dateOptions = generateDateOptions();

  const [dateIndex, setDateIndex] = useState(1); // Default to "Today" (index 1)

  const handleAdjust = (type, direction) => {
    const newDate = new Date(selectedDate);
    if (type === "date") {
      const newIndex = dateIndex + direction;
      if (newIndex >= 0 && newIndex < dateOptions.length) {
        setDateIndex(newIndex);
        const targetDay = dateOptions[newIndex];
        newDate.setFullYear(
          targetDay.getFullYear(),
          targetDay.getMonth(),
          targetDay.getDate(),
        );
      }
    } else if (type === "hour") {
      newDate.setHours((newDate.getHours() + direction + 24) % 24);
    } else if (type === "minute") {
      newDate.setMinutes((newDate.getMinutes() + direction * 5 + 60) % 60); // 5-min increments
    }
    setSelectedDate(newDate);
  };

  const getDayLabel = (index) => {
    if (index === 0) return "Yesterday";
    if (index === 1) return "Today";
    if (index === 2) return "Tomorrow";
    return dateOptions[index].toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    });
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={[styles.modalBox, { backgroundColor: colors.surface }]}>
          <Text style={[styles.title, { color: colors.text }]}>
            Select Time
          </Text>

          <View style={styles.row}>
            {/* Date Incrementer */}
            <View style={styles.column}>
              <TouchableOpacity onPress={() => handleAdjust("date", 1)}>
                <Ionicons name="chevron-up" size={30} color={colors.primary} />
              </TouchableOpacity>
              <Text style={[styles.valueText, { color: colors.text }]}>
                {getDayLabel(dateIndex)}
              </Text>
              <TouchableOpacity onPress={() => handleAdjust("date", -1)}>
                <Ionicons
                  name="chevron-down"
                  size={30}
                  color={colors.primary}
                />
              </TouchableOpacity>
            </View>

            {/* Hour Incrementer */}
            <View style={styles.column}>
              <TouchableOpacity onPress={() => handleAdjust("hour", 1)}>
                <Ionicons name="chevron-up" size={30} color={colors.primary} />
              </TouchableOpacity>
              <Text style={[styles.valueText, { color: colors.text }]}>
                {selectedDate.getHours().toString().padStart(2, "0")}
              </Text>
              <TouchableOpacity onPress={() => handleAdjust("hour", -1)}>
                <Ionicons
                  name="chevron-down"
                  size={30}
                  color={colors.primary}
                />
              </TouchableOpacity>
            </View>
            <Text style={[styles.colon, { color: colors.text }]}>:</Text>

            {/* Minute Incrementer */}
            <View style={styles.column}>
              <TouchableOpacity onPress={() => handleAdjust("minute", 1)}>
                <Ionicons name="chevron-up" size={30} color={colors.primary} />
              </TouchableOpacity>
              <Text style={[styles.valueText, { color: colors.text }]}>
                {selectedDate.getMinutes().toString().padStart(2, "0")}
              </Text>
              <TouchableOpacity onPress={() => handleAdjust("minute", -1)}>
                <Ionicons
                  name="chevron-down"
                  size={30}
                  color={colors.primary}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.btnRow}>
            <TouchableOpacity
              onPress={onClose}
              style={[styles.btn, { backgroundColor: colors.border }]}
            >
              <Text style={{ color: colors.text, fontWeight: "bold" }}>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onConfirm(selectedDate.getTime())}
              style={[styles.btn, { backgroundColor: colors.primary }]}
            >
              <Text style={{ color: "#121212", fontWeight: "bold" }}>
                Confirm
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "85%",
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
  },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    width: "100%",
    marginBottom: 30,
  },
  column: { alignItems: "center" },
  valueText: { fontSize: 22, fontWeight: "bold", marginVertical: 10 },
  colon: { fontSize: 24, fontWeight: "bold", marginHorizontal: 5 },
  btnRow: { flexDirection: "row", gap: 15, width: "100%" },
  btn: { flex: 1, padding: 15, borderRadius: 10, alignItems: "center" },
});
