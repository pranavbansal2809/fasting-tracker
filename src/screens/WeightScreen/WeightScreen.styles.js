import { StyleSheet } from "react-native";
import { typography } from "../../theme/typography";

export const createStyles = (colors) =>
  StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    content: { padding: 20 },
    card: {
      padding: 20,
      borderRadius: 15,
      marginBottom: 20,
      backgroundColor: colors.surface,
    },
    cardTitle: { ...typography.h3, color: colors.text, marginBottom: 15 },

    // 1. The outer wrapper for the whole chart section
    chartContainer: {
      borderRadius: 15,
      marginBottom: 20,
      backgroundColor: colors.surface,
      paddingRight: 30,
      // Add any container-specific shadows or borders here
    },

    // 2. The title inside the chart container
    chartTitle: {
      ...typography.h3,
      color: colors.text,
      marginBottom: 15,
      padding: 20,
    },

    // 3. The actual LineChart element styling
    chartCanvas: {
      marginVertical: 8,
      borderRadius: 16,
      padding: -25,
      paddingLeft: -10,
      // Do NOT add padding here, let the chartContainer handle the padding
    },

    // Compact Date Selector + Unit Toggle Inline Row
    controlsRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 15,
      gap: 12,
    },
    datePickerBtn: {
      flex: 1,
      padding: 12,
      borderRadius: 10,
      alignItems: "center",
      backgroundColor: colors.barBackground,
    },
    datePickerText: {
      ...typography.body,
      color: colors.text,
      fontWeight: "600",
    },

    // Pill Toggle Switch Styles
    pillToggleContainer: {
      flexDirection: "row",
      borderRadius: 20,
      padding: 3,
      backgroundColor: colors.barBackground,
      alignItems: "center",
      width: 100,
    },
    pillButton: {
      flex: 1,
      paddingVertical: 6,
      alignItems: "center",
      borderRadius: 17,
    },
    pillButtonActive: { backgroundColor: colors.primary },
    pillText: { fontSize: 12, fontWeight: "bold", color: colors.subtext },
    pillTextActive: { color: "#121212" },

    weightDisplayValue: {
      fontSize: 32,
      fontWeight: "bold",
      color: colors.primary,
      textAlign: "center",
      marginBottom: 5,
    },
    saveButton: {
      backgroundColor: colors.secondary,
      padding: 15,
      borderRadius: 10,
      alignItems: "center",
      marginTop: 10,
    },
    saveButtonText: { ...typography.button, color: "#121212" },
    chart: { marginVertical: 8, borderRadius: 16 },
    emptyText: {
      ...typography.body,
      color: colors.subtext,
      textAlign: "center",
      marginVertical: 20,
    },

    historyContainer: { marginTop: 10 },
    historyTitle: { ...typography.h3, color: colors.text, marginBottom: 10 },
    historyItem: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      padding: 15,
      borderRadius: 10,
      marginBottom: 10,
      backgroundColor: colors.surface,
    },
    historyDate: { ...typography.body, color: colors.subtext, marginBottom: 2 },
    historyWeight: { ...typography.bodyLarge, color: colors.text },
    deleteBtn: { padding: 8 },
  });
