import type { JSX } from "react";
import { useState } from "react";
import HabitCardComponent from "../../../widgets/HabitListPage/HabitCard/ui/HabitCard.tsx";
import {
  useAppSelector,
  useAppDispatch,
} from "../../../shared/providers/store/hooks.ts";
import { addHabit } from "../../../entities/habit/model/slice.ts";
import styles from "./HabitsListPage.module.css";
import type { Habit } from "../../../entities/habit/model/types.ts";

export default function HabitsListPage(): JSX.Element {
  const habitsList = useAppSelector(
    (applicationState) => applicationState.habits.items,
  );
  const applicationDispatch = useAppDispatch();

  const [habitInput, setHabitInput] = useState<string>("");

  const colorPaletteList = [
    "#9fb4c3",
    "#eed0f1",
    "#c5eae5",
    "#d5def4",
    "#A084DC",
  ];

  function getNextHabitId(existingHabits: Habit[]): string {
    const numericParts = existingHabits
      .map((habitItem) => {
        const match = habitItem.id.match(/^habit-(\d+)$/);
        return match ? Number(match[1]) : NaN;
      })
      .filter((numericValue) => !Number.isNaN(numericValue));

    if (numericParts.length === 0) {
      return `habit-${Date.now()}`;
    }

    const maxNumber = Math.max(...numericParts);
    return `habit-${maxNumber + 1}`;
  }

  function handleHabitSubmit(event: React.FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const trimmedTitle = habitInput.trim();
    if (trimmedTitle === "") return;

    const newId = getNextHabitId(habitsList);

    const chosenColor =
      colorPaletteList[habitsList.length % colorPaletteList.length];

    const newHabit: Habit = {
      id: newId,
      title: trimmedTitle,
      completedDates: [],
      color: chosenColor,
    };

    applicationDispatch(addHabit(newHabit));
    setHabitInput("");
  }

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>МОИ ПРИВЫЧКИ</h1>

      <form
        className={styles.addForm}
        onSubmit={handleHabitSubmit}
        aria-label="Добавить новую привычку"
      >
        <label htmlFor="new-habit-title" className={styles.visuallyHidden}>
          Название новой привычки
        </label>

        <input
          id="new-habit-title"
          className={styles.inputField}
          placeholder="Введите название привычки"
          value={habitInput}
          onChange={(event) => setHabitInput(event.target.value)}
          aria-label="Название новой привычки"
        />

        <button
          type="submit"
          className={styles.addButton}
          aria-label="Добавить привычку"
        >
          +
        </button>
      </form>

      <section className={styles.list}>
        {habitsList.map((habitItem: Habit) => (
          <HabitCardComponent key={habitItem.id} habit={habitItem} />
        ))}
      </section>
    </main>
  );
}
