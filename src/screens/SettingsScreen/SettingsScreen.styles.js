import { StyleSheet } from "react-native";
import { typography } from "../../theme/typography";

export const createStyles = (colors) =>
  StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    container: { flex: 1, padding: 20 },

    section: {
      padding: 20,
      borderRadius: 15,
      marginBottom: 20,
      backgroundColor: colors.surface,
      shadowColor: colors.shadow,
      shadowOpacity: 0.05,
      shadowRadius: 10,
      elevation: 2,
    },
    sectionTitle: { ...typography.h3, color: colors.text, marginBottom: 15 },
    subtext: { ...typography.body, color: colors.subtext, marginBottom: 15 },

    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    rowText: { ...typography.bodyLarge, color: colors.text },

    buttonRow: { flexDirection: "row", gap: 10 },
    actionBtn: { flex: 1, padding: 12, borderRadius: 8, alignItems: "center" },
    exportBtn: { backgroundColor: colors.primary },
    importBtn: { backgroundColor: colors.barBackground },
    btnTextDark: { ...typography.button, color: "#121212" },
    btnText: { ...typography.button, color: colors.text },

    clearBtn: {
      padding: 12,
      backgroundColor: colors.error,
      borderRadius: 8,
      alignItems: "center",
    },
    clearBtnText: { ...typography.button, color: "#FFFFFF" },
  });
