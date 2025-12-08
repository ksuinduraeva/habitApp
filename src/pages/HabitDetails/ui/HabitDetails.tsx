import type { JSX } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { DayPicker } from "react-day-picker";
import {
  useAppSelector,
  useAppDispatch,
} from "../../../shared/providers/store/hooks.ts";
import { updateHabit } from "../../../entities/habit/model/slice.ts";
import styles from "./HabitDetails.module.css";
import type { Habit } from "../../../entities/habit/model/types.ts";
import { formatLocalDate, parseLocalDate } from "../../../shared/lib/date";

export default function HabitDetails(): JSX.Element {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const habit = useAppSelector((state) =>
    state.habits.items.find((item) => item.id === id),
  ) as Habit | undefined;

  if (!habit) {
    return (
      <main className={styles.container}>
        <button className={styles.backButton} onClick={() => navigate(-1)}>
          ← Назад
        </button>
        <p className={styles.notFoundText}>Привычка не найдена</p>
      </main>
    );
  }

  const selectedDateObjects: Date[] = habit.completedDates
    .map((dateString) => {
      try {
        return parseLocalDate(dateString);
      } catch {
        return undefined;
      }
    })
    .filter(Boolean) as Date[];

  const onChangeDates = (dates: Date | Date[] | undefined): void => {
    let normalizedDates: Date[] = [];

    if (!dates) {
      normalizedDates = [];
    } else if (Array.isArray(dates)) {
      normalizedDates = dates;
    } else {
      normalizedDates = [dates];
    }

    const normalizedStrings = Array.from(
      new Set(normalizedDates.map((dateObject) => formatLocalDate(dateObject))),
    ).sort((a, b) => (a < b ? 1 : -1));

    dispatch(
      updateHabit({
        id: habit.id,
        changes: {
          completedDates: normalizedStrings,
        },
      }),
    );
  };

  const selectionStyles = {
    selected: {
      backgroundColor: habit.color,
      color: "#ffffff",
    },
    today: {
      fontWeight: "700",
    },
  };

  return (
    <main className={styles.container}>
      <div className={styles.headerRow}>
        <button className={styles.backButton} onClick={() => navigate(-1)}>
          ← Назад
        </button>
        <h2 className={styles.title}>{habit.title}</h2>
      </div>

      <section className={styles.calendarSection}>
        <DayPicker
          mode="multiple"
          selected={selectedDateObjects}
          onSelect={onChangeDates}
          modifiers={{ selected: selectedDateObjects }}
          modifiersStyles={selectionStyles}
          numberOfMonths={1}
        />
      </section>
    </main>
  );
}
