import { create } from "zustand";
import { persist } from "zustand/middleware";

interface State {
  language: string;
  uiTheme: string;
}

interface Actions {
  setLanguage: (language: string) => void;
  setUiTheme: (uiTheme: string) => void;
}

export const useUiStore = create(
  persist<State & Actions>(
    (set) => ({
      language: "es",
      uiTheme: "light",
      setLanguage: (language) => set({ language }),
      setUiTheme: (uiTheme) => set({ uiTheme }),
    }),
    {
      name: "ui",
    },
  ),
);
