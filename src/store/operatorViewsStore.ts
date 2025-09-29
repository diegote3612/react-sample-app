import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface OperatorViewType {
  id: string;
  name: string;
}

export interface OperatorGroupViewType {
  id: string;
  name: string;
  views: OperatorViewType[];
}

interface State {
  groupViews: OperatorGroupViewType[];
}

interface Actions {
  setGroupViews: (groupViews: OperatorGroupViewType[]) => void;
  clearGroupViews: () => void;
}

export const useOperatorViewsStore = create(
  persist<State & Actions>(
    (set) => ({
      groupViews: [],
      setGroupViews: (groupViews) => set({ groupViews }),
      clearGroupViews: () => set({ groupViews: [] }),
    }),
    {
      name: "operator-views",
    },
  ),
);
