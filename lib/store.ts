import { create } from "zustand";
import type { City, Route, AnimationState } from "@/types";

interface TravelStore {
  cities: City[];
  routes: Route[];
  animationState: AnimationState;
  addCity: (city: City) => void;
  removeCity: (id: string) => void;
  addRoute: (route: Route) => void;
  removeRoute: (id: string) => void;
  updateAnimationState: (state: Partial<AnimationState>) => void;
}

export const useTravelStore = create<TravelStore>((set) => ({
  cities: [],
  routes: [],
  animationState: {
    isPlaying: false,
    currentTime: 0,
    duration: 10,
    speed: 1,
  },
  addCity: (city) =>
    set((state) => ({ cities: [...state.cities, city] })),
  removeCity: (id) =>
    set((state) => ({
      cities: state.cities.filter((c) => c.id !== id),
    })),
  addRoute: (route) =>
    set((state) => ({ routes: [...state.routes, route] })),
  removeRoute: (id) =>
    set((state) => ({
      routes: state.routes.filter((r) => r.id !== id),
    })),
  updateAnimationState: (newState) =>
    set((state) => ({
      animationState: { ...state.animationState, ...newState },
    })),
}));

