import { StyleSheet } from "react-native";
import { typography } from "../../theme/typography";

export const createStyles = (colors) =>
  StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    content: { padding: 20, alignItems: "center", paddingBottom: 40 },

    // Plan Selector
    planSelector: {
      flexDirection: "row",
      gap: 10,
      marginBottom: 30,
      flexWrap: "wrap",
      justifyContent: "center",
    },
    planButton: {
      paddingVertical: 10,
      paddingHorizontal: 18,
      borderRadius: 20,
      backgroundColor: colors.surface,
    },
    planButtonActive: { backgroundColor: colors.primary },
    planText: { ...typography.bodyLarge, color: colors.text },
    planTextActive: { color: "#000000" },

    // Timer Display
    timerWrapper: { alignItems: "center", marginVertical: 30 },
    timerStatus: {
      ...typography.body,
      textTransform: "uppercase",
      letterSpacing: 1,
      marginBottom: 8,
      color: colors.subtext,
    },
    timerValue: {
      ...typography.h1,
      color: colors.text,
      fontVariant: ["tabular-nums"],
    },
    overtimeText: { color: colors.primary },
    elapsedSubtext: {
      ...typography.bodySmall,
      marginTop: 8,
      color: colors.subtext,
    },

    // Action Button
    actionButton: {
      paddingVertical: 18,
      borderRadius: 30,
      width: "85%",
      alignItems: "center",
      marginBottom: 40,
    },
    startButton: { backgroundColor: colors.primary },
    endButton: { backgroundColor: colors.error },
    actionButtonText: { ...typography.button, color: "#121212" },

    // Recent Section
    recentSection: { width: "100%", alignSelf: "stretch" },
    sectionTitle: { ...typography.h3, color: colors.text, marginBottom: 15 },
    emptyText: {
      textAlign: "center",
      fontStyle: "italic",
      marginVertical: 20,
      color: colors.subtext,
    },
    fullHistoryButton: { alignSelf: "center", marginTop: 10, padding: 10 },
    fullHistoryText: {
      color: colors.primary,
      fontSize: 16,
      fontWeight: "bold",
    },
  });
