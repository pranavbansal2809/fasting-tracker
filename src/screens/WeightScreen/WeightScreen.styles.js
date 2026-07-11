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
      shadowColor: colors.shadow,
      shadowOpacity: 0.05,
      shadowRadius: 10,
      elevation: 2,
    },
    cardTitle: { ...typography.h3, color: colors.text, marginBottom: 15 },

    inputRow: { flexDirection: "row", alignItems: "center", marginBottom: 15 },
    input: {
      flex: 1,
      fontSize: 24,
      padding: 15,
      borderRadius: 10,
      textAlign: "center",
      backgroundColor: colors.barBackground,
      color: colors.text,
    },
    unitText: {
      ...typography.bodyLarge,
      color: colors.subtext,
      marginLeft: 10,
    },

    datePickerBtn: {
      padding: 15,
      borderRadius: 10,
      alignItems: "center",
      marginBottom: 15,
      backgroundColor: colors.barBackground,
    },
    datePickerText: { ...typography.body, color: colors.text },

    saveButton: {
      backgroundColor: colors.secondary,
      padding: 15,
      borderRadius: 10,
      alignItems: "center",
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
      padding: 15,
      borderRadius: 10,
      marginBottom: 10,
      backgroundColor: colors.surface,
    },
    historyDate: { ...typography.body, color: colors.subtext },
    historyWeight: { ...typography.bodyLarge, color: colors.text },
  });
