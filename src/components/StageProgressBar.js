import { StyleSheet, Text, View } from "react-native";

export default function StageProgressBar({
  progressPercent,
  currentStage,
  isActive,
  colors,
}) {
  return (
    <View style={styles.container}>
      <View
        style={[styles.background, { backgroundColor: colors.barBackground }]}
      >
        <View
          style={[
            styles.fill,
            { width: `${progressPercent}%`, backgroundColor: colors.primary },
          ]}
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={[styles.label, { color: colors.text }]}>
          Stage:{" "}
          <Text style={{ color: colors.primary, fontWeight: "bold" }}>
            {isActive ? currentStage : "Not Started"}
          </Text>
        </Text>
        <Text style={[styles.percent, { color: colors.subtext }]}>
          {Math.floor(progressPercent)}%
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: "100%", marginBottom: 40 },
  background: {
    height: 16,
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 10,
  },
  fill: { height: "100%", borderRadius: 8 },
  textContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: { fontSize: 14, fontWeight: "600" },
  percent: { fontSize: 14, fontWeight: "bold" },
});
