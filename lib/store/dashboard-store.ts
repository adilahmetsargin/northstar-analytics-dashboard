"use client";

import { create } from "zustand";
import type { AccountStatus, DashboardFilters, Region } from "@/types";

interface DashboardState {
  filters: DashboardFilters;
  setQuery: (query: string) => void;
  setRegion: (region: Region | "all") => void;
  setStatus: (status: AccountStatus | "all") => void;
  resetFilters: () => void;
}

const initialFilters: DashboardFilters = { query: "", region: "all", status: "all" };

export const useDashboardStore = create<DashboardState>((set) => ({
  filters: initialFilters,
  setQuery: (query) => set((state) => ({ filters: { ...state.filters, query } })),
  setRegion: (region) => set((state) => ({ filters: { ...state.filters, region } })),
  setStatus: (status) => set((state) => ({ filters: { ...state.filters, status } })),
  resetFilters: () => set({ filters: initialFilters })
}));
