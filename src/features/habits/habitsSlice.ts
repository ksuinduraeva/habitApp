import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { MOCK_HABITS } from "../../mocks/const";
import type { Habit } from "../../types";

type State = {
  items: Habit[];
};

const persisted = (() => {
  try {
    const raw = localStorage.getItem("habits");
    if (!raw) return null;
    return JSON.parse(raw) as Habit[];
  } catch {
    return null;
  }
})();

const initialState: State = {
  items: persisted ?? (MOCK_HABITS as Habit[]),
};

const habitsSlice = createSlice({
  name: "habits",
  initialState,
  reducers: {
    setHabits(state, action: PayloadAction<Habit[]>) {
      state.items = action.payload;
    },

    updateHabit(
      state,
      action: PayloadAction<{ id: string; changes: Partial<Habit> }>,
    ) {
      const { id, changes } = action.payload;

      state.items = state.items.map((habit) => {
        if (habit.id !== id) {
          return habit;
        }

        return {
          ...habit,
          ...changes,
        };
      });
    },

    addHabit(state, action: PayloadAction<Habit>) {
      state.items.unshift(action.payload);
    },

    removeHabit(state, action: PayloadAction<string>) {
      state.items = state.items.filter((habit) => habit.id !== action.payload);
    },
  },
});

export const { setHabits, updateHabit, addHabit, removeHabit } =
  habitsSlice.actions;
export default habitsSlice.reducer;
