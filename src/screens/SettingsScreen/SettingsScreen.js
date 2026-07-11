import * as DocumentPicker from "expo-document-picker";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import {
    Alert,
    SafeAreaView,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { useStore } from "../../store/useStore";
import { darkColors, lightColors } from "../../theme/colors";
import { createStyles } from "./SettingsScreen.styles";

export default function SettingsScreen() {
  const store = useStore();
  const { theme, setTheme, clearAllData, importData } = store;

  const isDark = theme === "dark";
  const colors = isDark ? darkColors : lightColors;
  const styles = createStyles(colors);

  const handleClearData = () => {
    Alert.alert(
      "Clear All Data",
      "Are you sure you want to delete all local data? Make sure you have a backup first.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: clearAllData },
      ],
    );
  };

  const handleExport = async () => {
    try {
      const dataToSave = {
        weightLogs: store.weightLogs,
        fastingPlan: store.fastingPlan,
        theme: store.theme,
        exportDate: new Date().toISOString(),
      };
      const fileUri = `${FileSystem.documentDirectory}FastTrack_Backup.json`;
      await FileSystem.writeAsStringAsync(fileUri, JSON.stringify(dataToSave));

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(fileUri, {
          mimeType: "application/json",
          dialogTitle: "Save Backup",
          UTI: "public.json",
        });
      } else {
        Alert.alert("Error", "Sharing is not available on this device.");
      }
    } catch (error) {
      Alert.alert("Export Failed", "Could not create backup file.");
    }
  };

  const handleImport = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "application/json",
        copyToCacheDirectory: true,
      });
      if (result.canceled) return;

      const fileContents = await FileSystem.readAsStringAsync(
        result.assets[0].uri,
      );
      const parsedData = JSON.parse(fileContents);

      if (parsedData && parsedData.weightLogs) {
        importData(parsedData);
        Alert.alert("Success", "Your data has been restored!");
      } else {
        Alert.alert(
          "Invalid File",
          "This doesn't look like a valid FastTrack backup file.",
        );
      }
    } catch (error) {
      Alert.alert("Import Failed", "Could not read the backup file.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.row}>
            <Text style={styles.rowText}>Dark Mode</Text>
            <Switch
              value={isDark}
              onValueChange={(val) => setTheme(val ? "dark" : "light")}
              trackColor={{ false: "#767577", true: colors.primary }}
              thumbColor={"#FFF"}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Device Backup</Text>
          <Text style={styles.subtext}>
            Save a file to your device to keep your data safe if you uninstall
            the app.
          </Text>
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.actionBtn, styles.exportBtn]}
              onPress={handleExport}
            >
              <Text style={styles.btnTextDark}>Export Data</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, styles.importBtn]}
              onPress={handleImport}
            >
              <Text style={styles.btnText}>Import Data</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data Management</Text>
          <TouchableOpacity style={styles.clearBtn} onPress={handleClearData}>
            <Text style={styles.clearBtnText}>Clear All Data</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
