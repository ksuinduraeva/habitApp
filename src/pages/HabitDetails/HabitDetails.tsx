import type { JSX } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { DayPicker } from "react-day-picker";
import { useAppSelector, useAppDispatch } from "../../hooks";
import { updateHabit } from "../../features/habits/habitsSlice";
import styles from "./HabitDetails.module.css";
import type { Habit } from "../../types";

function parseDateStringToLocalDate(dateString: string): Date {
  const [yearString, monthString, dayString] = dateString.split("-");
  const yearNumber = Number(yearString);
  const monthIndex = Number(monthString) - 1;
  const dayNumber = Number(dayString);
  return new Date(yearNumber, monthIndex, dayNumber);
}

function formatLocalDateToYYYYMMDD(dateObject: Date): string {
  const year = dateObject.getFullYear();
  const month = String(dateObject.getMonth() + 1).padStart(2, "0");
  const day = String(dateObject.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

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
        return parseDateStringToLocalDate(dateString);
      } catch {
        return undefined;
      }
    })
    .filter(Boolean) as Date[];

  const handleSelectedDatesChange = (
    dates: Date | Date[] | undefined,
  ): void => {
    let normalizedSelectedDates: Date[] = [];

    if (!dates) {
      normalizedSelectedDates = [];
    } else if (Array.isArray(dates)) {
      normalizedSelectedDates = dates;
    } else {
      normalizedSelectedDates = [dates];
    }

    const normalizedStrings = Array.from(
      new Set(
        normalizedSelectedDates.map((dateObject) =>
          formatLocalDateToYYYYMMDD(dateObject),
        ),
      ),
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

  const selectionModifierStyles = {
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
          onSelect={handleSelectedDatesChange}
          modifiers={{ selected: selectedDateObjects }}
          modifiersStyles={selectionModifierStyles}
          numberOfMonths={1}
        />
      </section>
    </main>
  );
}
