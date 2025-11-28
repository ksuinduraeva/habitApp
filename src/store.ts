import { configureStore } from "@reduxjs/toolkit";
import habitsReducer from "./features/habits/habitsSlice";

export const store = configureStore({
  reducer: {
    habits: habitsReducer,
  },
});

store.subscribe(() => {
  try {
    const state = store.getState();
    localStorage.setItem("habits", JSON.stringify(state.habits.items));
  } catch (error) {
    if (error instanceof Error) {
      console.error("Ошибка сохранения habits в localStorage:", error.message);
    } else {
      console.error("Неизвестная ошибка при сохранении habits:", String(error));
    }
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
