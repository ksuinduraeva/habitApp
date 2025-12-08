import type { Habit } from "../entities/habit/model/types.ts";

export const MOCK_HABITS: Habit[] = [
  {
    id: "habit-1",
    title: "Утренняя зарядка",
    completedDates: ["2025-11-07", "2025-11-08", "2025-11-10"],
    color: "#9fb4c3",
  },
  {
    id: "habit-2",
    title: "Медитация 10 минут",
    completedDates: ["2025-11-05", "2025-11-09"],
    color: "#9fb4c3",
  },
  {
    id: "habit-3",
    title: "Чтение (30 мин)",
    completedDates: ["2025-11-01", "2025-11-03", "2025-11-06", "2025-11-10"],
    color: "#9fb4c3",
  },
  {
    id: "habit-4",
    title: "Выпить 2L воды",
    completedDates: ["2025-11-08", "2025-11-09", "2025-11-10", "2025-11-11"],
    color: "#9fb4c3",
  },
  {
    id: "habit-5",
    title: "Изучение английского — 20 минут",
    completedDates: ["2025-10-30", "2025-11-02", "2025-11-10"],
    color: "#9fb4c3",
  },
];
