
import { create } from "zustand";

export const useTaxiStore = create((set) => ({
  // State initial
  isNightMode: false,
  activeRide: null,
  rideHistory: [],

  // Actions
  toggleNightMode: () =>
    set((state) => ({
      isNightMode: !state.isNightMode,
    })),

  startRide: (rideData) =>
    set({
      activeRide: rideData,
    }),

  endRide: () =>
    set((state) => {
      if (!state.activeRide) return state;

      // Ajouter la date de finla course
      const completedRide = {
        ...state.activeRide,
        endDate: new Date().toISOString(),
      };

      return {
        activeRide: null,
        rideHistory: [...state.rideHistory, completedRide],
      };
    }),

  cancelRide: () =>
    set({
      activeRide: null,
    }),
}));
