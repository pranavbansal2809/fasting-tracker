import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const useStore = create(
  persist(
    (set) => ({
      theme: "dark",
      setTheme: (theme) => set({ theme }),

      // --- Fasting State ---
      fastingPlan: 16,
      fastStartTime: null,
      pastFasts: [],

      setFastingPlan: (hours) => set({ fastingPlan: hours }),
      startFast: () => set({ fastStartTime: Date.now() }),

      endFast: (save = true) =>
        set((state) => {
          if (!state.fastStartTime) return {};

          const durationMs = Date.now() - state.fastStartTime;
          const newPastFasts = [...(state.pastFasts || [])];

          if (save) {
            newPastFasts.push({
              id: Date.now().toString(),
              endTime: new Date().toISOString(),
              durationMs,
              goal: state.fastingPlan,
            });
          }

          return {
            fastStartTime: null,
            pastFasts: newPastFasts,
          };
        }),

      deleteFast: (id) =>
        set((state) => ({
          pastFasts: state.pastFasts.filter((fast) => fast.id !== id),
        })),

      // --- Weight State (Internal storage normalized in KG) ---
      weightLogs: [],
      weightUnit: "kg",

      setWeightUnit: (unit) => set({ weightUnit: unit }),

      addWeightLog: (weightInKg, date, overwriteId = null) =>
        set((state) => {
          let updatedLogs = [...state.weightLogs];

          if (overwriteId) {
            updatedLogs = updatedLogs.map((log) =>
              log.id === overwriteId
                ? {
                    ...log,
                    weight: parseFloat(weightInKg),
                    date: date.toISOString(),
                  }
                : log,
            );
          } else {
            updatedLogs.push({
              id: Date.now().toString(),
              weight: parseFloat(weightInKg),
              date: date.toISOString(),
            });
          }

          updatedLogs.sort((a, b) => new Date(a.date) - new Date(b.date));
          return { weightLogs: updatedLogs };
        }),

      deleteWeightLog: (id) =>
        set((state) => ({
          weightLogs: state.weightLogs.filter((log) => log.id !== id),
        })),

      clearAllData: () =>
        set({ weightLogs: [], pastFasts: [], fastStartTime: null }),
      importData: (data) => set((state) => ({ ...state, ...data })),
    }),
    {
      name: "fasting-app-storage",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
