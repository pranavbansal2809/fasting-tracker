import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const useStore = create(
  persist(
    (set) => ({
      // Fasting State
      fastingPlan: 16, // Default to 16 hours
      fastStartTime: null,

      setFastingPlan: (hours) => set({ fastingPlan: hours }),

      startFast: () => set({ fastStartTime: Date.now() }),

      endFast: () =>
        set((state) => {
          // Here you could save the fast to a history array if needed
          return { fastStartTime: null };
        }),

      // Weight State
      weightLogs: [], // Array of { id, date, weight }

      addWeightLog: (weight, date) =>
        set((state) => {
          const newLog = {
            id: Date.now().toString(),
            weight: parseFloat(weight),
            date: date.toISOString(),
          };

          // Add new log and sort chronologically
          const updatedLogs = [...state.weightLogs, newLog].sort(
            (a, b) => new Date(a.date) - new Date(b.date),
          );

          return { weightLogs: updatedLogs };
        }),
    }),
    {
      name: "fasting-app-storage",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
