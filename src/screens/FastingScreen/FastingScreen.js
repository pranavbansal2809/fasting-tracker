import { useState } from "react";
import {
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

const PLANS = [14, 16, 18, 20];

export default function FastingScreen() {
  // Global State
  const {
    theme,
    fastingPlan,
    setFastingPlan,
    fastStartTime,
    startFast,
    endFast,
    pastFasts = [],
  } = useStore();

  // Local State & Theming
  const [modalVisible, setModalVisible] = useState(false);
  const colors = theme === "dark" ? darkColors : lightColors;
  const styles = createStyles(colors);

  // Business Logic (Custom Hook)
  const timer = useFastingTimer(fastStartTime, fastingPlan);

  // Data Preparation
  const recentFasts = [...pastFasts].reverse().slice(0, 5);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* --- Plan Selector --- */}
        {!fastStartTime && (
          <View style={styles.planSelector}>
            {PLANS.map((plan) => (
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

        {/* --- Main Timer Display --- */}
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

        {/* --- Biological Progress Bar --- */}
        <StageProgressBar
          progressPercent={timer.progressPercent}
          currentStage={timer.currentStage}
          isActive={!!fastStartTime}
          colors={colors}
        />

        {/* --- Action Button --- */}
        <TouchableOpacity
          style={[
            styles.actionButton,
            fastStartTime ? styles.endButton : styles.startButton,
          ]}
          onPress={fastStartTime ? endFast : startFast}
        >
          <Text style={styles.actionButtonText}>
            {fastStartTime ? "End Fast" : "Start Fast"}
          </Text>
        </TouchableOpacity>

        {/* --- Recent Fasts Section --- */}
        <View style={styles.recentSection}>
          <Text style={styles.sectionTitle}>Recent Fasts</Text>

          {recentFasts.length > 0 ? (
            recentFasts.map((fast, index) => (
              <HistoryCard
                key={fast.id || index.toString()}
                fastData={fast}
                colors={colors}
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

      {/* --- History Modal --- */}
      <FastingHistoryModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        pastFasts={[...pastFasts].reverse()}
        colors={colors}
      />
    </SafeAreaView>
  );
}
