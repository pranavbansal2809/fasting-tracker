import { useEffect, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Svg, { Circle } from "react-native-svg";
import { useStore } from "../store/useStore";

const STAGES = [
  { min: 0, max: 2, label: "Blood Sugar Rises" },
  { min: 2, max: 8, label: "Blood Sugar Drops" },
  { min: 8, max: 12, label: "Glycogen Depletion" },
  { min: 12, max: 18, label: "Ketosis (Fat Burning)" },
  { min: 18, max: Infinity, label: "Autophagy" },
];

const PLANS = [16, 18, 20];

export default function FastingScreen() {
  const { fastingPlan, fastStartTime, setFastingPlan, startFast, endFast } =
    useStore();
  const [elapsedMs, setElapsedMs] = useState(0);

  // Update timer every second
  useEffect(() => {
    let interval;
    if (fastStartTime) {
      interval = setInterval(() => {
        setElapsedMs(Date.now() - fastStartTime);
      }, 1000);
    } else {
      setElapsedMs(0);
    }
    return () => clearInterval(interval);
  }, [fastStartTime]);

  const elapsedHours = elapsedMs / (1000 * 60 * 60);
  const targetMs = fastingPlan * 60 * 60 * 1000;
  const remainingMs = Math.max(targetMs - elapsedMs, 0);

  // Formatting helpers
  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // Circular Progress Logic
  const size = 280;
  const strokeWidth = 15;
  const center = size / 2;
  const radius = center - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(elapsedMs / targetMs, 1);
  const strokeDashoffset = circumference - progress * circumference;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Plan Selector */}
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
                {plan}:8
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Timer Display */}
      <View style={styles.timerContainer}>
        <Svg width={size} height={size}>
          {/* Background Circle */}
          <Circle
            stroke="#2A2A2A"
            cx={center}
            cy={center}
            r={radius}
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Progress Circle */}
          <Circle
            stroke="#00E676"
            cx={center}
            cy={center}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="none"
            rotation="-90"
            origin={`${center}, ${center}`}
          />
        </Svg>

        <View style={styles.timerTextContainer}>
          <Text style={styles.elapsedText}>{formatTime(elapsedMs)}</Text>
          <Text style={styles.remainingText}>
            {fastStartTime
              ? `Remaining: ${formatTime(remainingMs)}`
              : "Ready to fast"}
          </Text>
        </View>
      </View>

      {/* Action Button */}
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

      {/* Biological Stages */}
      <View style={styles.stagesContainer}>
        <Text style={styles.stagesTitle}>Current Stage</Text>
        {STAGES.map((stage, index) => {
          const isActive =
            fastStartTime &&
            elapsedHours >= stage.min &&
            elapsedHours < stage.max;
          return (
            <View
              key={index}
              style={[styles.stageCard, isActive && styles.stageCardActive]}
            >
              <Text
                style={[styles.stageTime, isActive && styles.stageTextActive]}
              >
                {stage.min}
                {stage.max === Infinity ? "+" : `-${stage.max}`} hrs
              </Text>
              <Text
                style={[styles.stageLabel, isActive && styles.stageTextActive]}
              >
                {stage.label}
              </Text>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  content: { alignItems: "center", padding: 20, paddingBottom: 40 },
  planSelector: { flexDirection: "row", gap: 10, marginBottom: 20 },
  planButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: "#2A2A2A",
  },
  planButtonActive: { backgroundColor: "#00E676" },
  planText: { color: "#888", fontWeight: "bold" },
  planTextActive: { color: "#000" },
  timerContainer: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 30,
  },
  timerTextContainer: { position: "absolute", alignItems: "center" },
  elapsedText: { fontSize: 48, fontWeight: "bold", color: "#FFF" },
  remainingText: { fontSize: 16, color: "#888", marginTop: 5 },
  actionButton: {
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    width: "80%",
    alignItems: "center",
    marginBottom: 40,
  },
  startButton: { backgroundColor: "#00E676" },
  endButton: { backgroundColor: "#FF5252" },
  actionButtonText: { fontSize: 18, fontWeight: "bold", color: "#121212" },
  stagesContainer: { width: "100%" },
  stagesTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFF",
    marginBottom: 15,
  },
  stageCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    backgroundColor: "#1E1E1E",
    borderRadius: 10,
    marginBottom: 10,
  },
  stageCardActive: {
    backgroundColor: "rgba(0, 230, 118, 0.2)",
    borderColor: "#00E676",
    borderWidth: 1,
  },
  stageTime: { color: "#888", fontWeight: "600" },
  stageLabel: { color: "#CCC", fontWeight: "500" },
  stageTextActive: { color: "#00E676" },
});
