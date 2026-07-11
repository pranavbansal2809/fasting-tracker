import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const useStore = create(
  persist(
    (set) => ({
      theme: "dark",
      setTheme: (theme) => set({ theme }),

      fastingPlan: 16,
      fastStartTime: null,

      setFastingPlan: (hours) => set({ fastingPlan: hours }),
      startFast: () => set({ fastStartTime: Date.now() }),
      endFast: () => set({ fastStartTime: null }),

      weightLogs: [],
      addWeightLog: (weight, date) =>
        set((state) => {
          const newLog = {
            id: Date.now().toString(),
            weight: parseFloat(weight),
            date: date.toISOString(),
          };
          const updatedLogs = [...state.weightLogs, newLog].sort(
            (a, b) => new Date(a.date) - new Date(b.date),
          );
          return { weightLogs: updatedLogs };
        }),

      clearAllData: () => set({ weightLogs: [], fastStartTime: null }),

      // NEW: Restore data from a JSON file
      importData: (importedData) =>
        set((state) => ({
          weightLogs: importedData.weightLogs || state.weightLogs,
          fastingPlan: importedData.fastingPlan || state.fastingPlan,
          theme: importedData.theme || state.theme,
        })),
    }),
    {
      name: "fasting-app-storage",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
