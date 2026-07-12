import { useState } from "react";
import {
    Alert,
    SafeAreaView,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useFastingTimer } from "../../hooks/useFastingTimer";
import { useStore } from "../../store/useStore";
import { darkColors, lightColors } from "../../theme/colors";
import { createStyles } from "./FastingScreen.styles";

import CustomDateTimePickerModal from "../../components/CustomDateTimePickerModal";
import FastingHistoryModal from "../../components/FastingHistoryModal";
import HistoryCard from "../../components/HistoryCard";
import StageProgressBar from "../../components/StageProgressBar";

export default function FastingScreen() {
  const {
    theme,
    fastingPlan,
    setFastingPlan,
    fastStartTime,
    startFast,
    endFast,
    pastFasts = [],
    deleteFast,
  } = useStore();

  const [historyVisible, setHistoryVisible] = useState(false);
  const [pickerConfig, setPickerConfig] = useState({
    visible: false,
    type: null,
  }); // type: 'start' | 'end'

  const colors = theme === "dark" ? darkColors : lightColors;
  const styles = createStyles(colors);
  const timer = useFastingTimer(fastStartTime, fastingPlan);

  // Core Overlap Validation Rule
  const checkOverlap = (newStart, newEnd) => {
    return pastFasts.some((fast) => {
      // Overlap evaluates to true if the new timeline intersects the bounds of an existing fast
      return newStart < fast.endTime && newEnd > fast.startTime;
    });
  };

  const handleTimeConfirm = (timestamp) => {
    if (pickerConfig.type === "start") {
      // Starting a new fast with a custom time
      startFast(timestamp);
    } else if (pickerConfig.type === "end") {
      // Completing an active fast
      const durationMs = timestamp - fastStartTime;
      const MIN_FAST_MS = 8 * 60 * 60 * 1000;

      if (durationMs < MIN_FAST_MS) {
        Alert.alert(
          "Too Short",
          "Fasting must be at least 8 hours long to be recorded.",
        );
        return;
      }

      if (checkOverlap(fastStartTime, timestamp)) {
        Alert.alert(
          "Time Overlap",
          "This time frame overlaps with an already existing fasting session in your history.",
        );
        return;
      }

      endFast(timestamp, true);
    }
    setPickerConfig({ visible: false, type: null });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {!fastStartTime && (
          <View style={styles.planSelector}>
            {[14, 16, 18, 20].map((plan) => (
              <TouchableOpacity
                key={plan}
                style={[
                  styles.planButton,
                  fastingPlan === plan && styles.planButtonActive,
                ]}
                onPress={() => setFastingPlan(plan)}
              >
                <Text
                  style={[
                    styles.planText,
                    fastingPlan === plan && styles.planTextActive,
                  ]}
                >
                  {plan}:{24 - plan}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={styles.timerWrapper}>
          <Text style={styles.timerStatus}>
            {fastStartTime
              ? timer.isOvertime
                ? "Goal reached! Overtime:"
                : "Time Remaining"
              : `Goal: ${fastingPlan} Hours`}
          </Text>
          <Text
            style={[styles.timerValue, timer.isOvertime && styles.overtimeText]}
          >
            {fastStartTime
              ? `${timer.isOvertime ? "+" : ""}${timer.formattedRemaining}`
              : "Ready"}
          </Text>
        </View>

        <StageProgressBar
          progressPercent={timer.progressPercent}
          currentStage={timer.currentStage}
          nextStage={timer.nextStage}
          isActive={!!fastStartTime}
          colors={colors}
        />

        <TouchableOpacity
          style={[
            styles.actionButton,
            fastStartTime ? styles.endButton : styles.startButton,
          ]}
          onPress={() =>
            setPickerConfig({
              visible: true,
              type: fastStartTime ? "end" : "start",
            })
          }
        >
          <Text style={styles.actionButtonText}>
            {fastStartTime ? "Complete Fasting" : "Start Fast"}
          </Text>
        </TouchableOpacity>

        <View style={styles.recentSection}>
          <Text style={styles.sectionTitle}>Recent Fasts</Text>
          {pastFasts
            .slice(-5)
            .reverse()
            .map((fast, i) => (
              <HistoryCard
                key={fast.id || i}
                fastData={fast}
                colors={colors}
                onDelete={deleteFast}
              />
            ))}
          {pastFasts.length > 0 && (
            <TouchableOpacity
              style={styles.fullHistoryButton}
              onPress={() => setHistoryVisible(true)}
            >
              <Text style={styles.fullHistoryText}>See Full History</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>

      <FastingHistoryModal
        visible={historyVisible}
        onClose={() => setHistoryVisible(false)}
        pastFasts={[...pastFasts].reverse()}
        colors={colors}
        onDeleteFast={deleteFast}
      />

      <CustomDateTimePickerModal
        visible={pickerConfig.visible}
        onClose={() => setPickerConfig({ visible: false, type: null })}
        onConfirm={handleTimeConfirm}
        initialDate={Date.now()}
        colors={colors}
      />
    </SafeAreaView>
  );
}
