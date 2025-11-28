import type { JSX } from "react";
import { useState } from "react";
import HabitCardComponent from "../../components/HabitCard/HabitCard";
import { useAppSelector, useAppDispatch } from "../../hooks";
import { addHabit } from "../../features/habits/habitsSlice";
import styles from "./HabitsListPage.module.css";
import type { Habit } from "../../types";

export default function HabitsListPage(): JSX.Element {
  const habitsList = useAppSelector(
    (applicationState) => applicationState.habits.items,
  );
  const applicationDispatch = useAppDispatch();

  const [newHabitTitleInput, setNewHabitTitleInput] = useState<string>("");

  const colorPaletteList = [
    "#9fb4c3",
    "#eed0f1",
    "#c5eae5",
    "#d5def4",
    "#A084DC",
  ];

  function generateNextHabitIdFromExistingHabits(
    existingHabits: Habit[],
  ): string {
    const numericParts = existingHabits
      .map((habitItem) => {
        const match = habitItem.id.match(/^habit-(\d+)$/);
        return match ? Number(match[1]) : NaN;
      })
      .filter((numericValue) => !Number.isNaN(numericValue));

    if (numericParts.length === 0) {
      return `habit-${Date.now()}`;
    }

    const maximumNumber = Math.max(...numericParts);
    return `habit-${maximumNumber + 1}`;
  }

  function handleAddHabitFormSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ): void {
    event.preventDefault();

    const trimmedTitle = newHabitTitleInput.trim();
    if (trimmedTitle === "") return;

    const newId = generateNextHabitIdFromExistingHabits(habitsList);

    const chosenColor =
      colorPaletteList[habitsList.length % colorPaletteList.length];

    const newHabit: Habit = {
      id: newId,
      title: trimmedTitle,
      completedDates: [],
      color: chosenColor,
    };

    applicationDispatch(addHabit(newHabit));
    setNewHabitTitleInput("");
  }

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>МОИ ПРИВЫЧКИ</h1>

      <form
        className={styles.addForm}
        onSubmit={handleAddHabitFormSubmit}
        aria-label="Добавить новую привычку"
      >
        <label htmlFor="new-habit-title" className={styles.visuallyHidden}>
          Название новой привычки
        </label>

        <input
          id="new-habit-title"
          className={styles.inputField}
          placeholder="Введите название привычки"
          value={newHabitTitleInput}
          onChange={(event) => setNewHabitTitleInput(event.target.value)}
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
