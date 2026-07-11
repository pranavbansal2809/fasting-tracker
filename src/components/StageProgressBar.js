import { StyleSheet, Text, View } from "react-native";

export default function StageProgressBar({
  progressPercent,
  currentStage,
  nextStage,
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
        <View style={styles.stageMeta}>
          <Text style={[styles.label, { color: colors.text }]}>
            Stage:{" "}
            <Text style={{ color: colors.primary, fontWeight: "bold" }}>
              {isActive ? currentStage : "Not Started"}
            </Text>
          </Text>
          {isActive && (
            <Text style={[styles.label, { color: colors.text, marginTop: 4 }]}>
              Up Next:{" "}
              <Text style={{ color: colors.secondary, fontWeight: "bold" }}>
                {nextStage}
              </Text>
            </Text>
          )}
        </View>
        <Text style={[styles.percent, { color: colors.subtext }]}>
          {Math.floor(progressPercent)}%
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: "100%", marginBottom: 35 },
  background: {
    height: 16,
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 12,
  },
  fill: { height: "100%", borderRadius: 8 },
  textContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  stageMeta: { flex: 1, paddingRight: 10 },
  label: { fontSize: 14, fontWeight: "600", lineHeight: 20 },
  percent: { fontSize: 14, fontWeight: "bold", marginTop: 2 },
});
