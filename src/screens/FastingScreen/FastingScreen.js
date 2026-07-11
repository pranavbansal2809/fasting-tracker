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

  const [modalVisible, setModalVisible] = useState(false);
  const colors = theme === "dark" ? darkColors : lightColors;
  const styles = createStyles(colors);

  const timer = useFastingTimer(fastStartTime, fastingPlan);
  const recentFasts = [...pastFasts].reverse().slice(0, 5);

  const handleCompleteFasting = () => {
    // 8 Hours validation check (8 hours = 28,800,000 milliseconds)
    const MIN_FAST_MS = 8 * 60 * 60 * 1000;

    if (timer.elapsedMs < MIN_FAST_MS) {
      Alert.alert(
        "Fasting Duration Too Short",
        "Fasting must be at least 8 hours long to be recorded.",
        [
          {
            text: "Keep Fasting",
            style: "cancel",
          },
          {
            text: "Discard Session",
            style: "destructive",
            onPress: () => endFast(false), // Reset timer but don't save to history
          },
        ],
      );
    } else {
      endFast(true); // Save successfully to past history
    }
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
          {fastStartTime && (
            <Text style={styles.elapsedSubtext}>
              Elapsed: {timer.formattedElapsed}
            </Text>
          )}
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
          onPress={fastStartTime ? handleCompleteFasting : startFast}
        >
          <Text style={styles.actionButtonText}>
            {fastStartTime ? "Complete Fasting" : "Start Fast"}
          </Text>
        </TouchableOpacity>

        <View style={styles.recentSection}>
          <Text style={styles.sectionTitle}>Recent Fasts</Text>

          {recentFasts.length > 0 ? (
            recentFasts.map((fast, index) => (
              <HistoryCard
                key={fast.id || index.toString()}
                fastData={fast}
                colors={colors}
                onDelete={deleteFast}
              />
            ))
          ) : (
            <Text style={styles.emptyText}>No completed fasts yet.</Text>
          )}

          {pastFasts.length > 0 && (
            <TouchableOpacity
              style={styles.fullHistoryButton}
              onPress={() => setModalVisible(true)}
            >
              <Text style={styles.fullHistoryText}>See Full History</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>

      <FastingHistoryModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        pastFasts={[...pastFasts].reverse()}
        colors={colors}
        onDeleteFast={deleteFast}
      />
    </SafeAreaView>
  );
}
