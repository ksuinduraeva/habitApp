import type { JSX } from "react";
import type {
  MouseEvent as ReactMouseEvent,
  KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../hooks";
import { updateHabit } from "../../features/habits/habitsSlice";
import styles from "./HabitCard.module.css";
import type { Habit } from "../../types";

interface HabitCardProperties {
  habit: Habit;
}

function formatLocalDateToYYYYMMDD(dateObject: Date): string {
  const year = dateObject.getFullYear();
  const month = String(dateObject.getMonth() + 1).padStart(2, "0");
  const day = String(dateObject.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getLastNLocalDates(numberOfDays: number): string[] {
  const result: string[] = [];
  const today = new Date();
  for (let offset = 0; offset < numberOfDays; offset += 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - offset);
    result.push(formatLocalDateToYYYYMMDD(date));
  }
  return result;
}

function formatYYYYMMDDToDDMM(dateString: string): string {
  const parts = dateString.split("-");
  if (parts.length !== 3) return dateString;
  const [, month, day] = parts;
  return `${day}.${month}`;
}

export default function HabitCard({ habit }: HabitCardProperties): JSX.Element {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const lastFiveLocalDates = getLastNLocalDates(5);

  const handleCardClick = (): void => {
    navigate(`/habit/${habit.id}`);
  };

  const handleCheckboxClick = (
    mouseEvent: ReactMouseEvent<HTMLInputElement>,
    dateString: string,
  ): void => {
    mouseEvent.stopPropagation();

    const isAlreadyCompleted = habit.completedDates.includes(dateString);
    const newCompletedDates = isAlreadyCompleted
      ? habit.completedDates.filter(
          (completedDate) => completedDate !== dateString,
        )
      : [...habit.completedDates, dateString];

    dispatch(
      updateHabit({
        id: habit.id,
        changes: { completedDates: newCompletedDates },
      }),
    );
  };

  const handleCardKeyDown = (
    keyboardEvent: ReactKeyboardEvent<HTMLElement>,
  ): void => {
    if (keyboardEvent.key === "Enter") handleCardClick();
  };

  return (
    <article
      className={styles.habitCard}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={handleCardKeyDown}
      aria-label={`Открыть детали привычки ${habit.title}`}
    >
      <div className={styles.leftBlock}>
        <div className={styles.titleRow}>
          <div
            className={styles.colorMark}
            style={{ backgroundColor: habit.color }}
            aria-hidden
          />
          <div className={styles.habitTitle}>{habit.title}</div>
        </div>

        <div className={styles.datesRow}>
          {lastFiveLocalDates.map((dateString) => {
            const isChecked = habit.completedDates.includes(dateString);
            const shortLabel = formatYYYYMMDDToDDMM(dateString);

            return (
              <label key={dateString} className={styles.dateItem}>
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => {}}
                  onClick={(event) => handleCheckboxClick(event, dateString)}
                  aria-checked={isChecked}
                />
                <span className={styles.dateLabel}>{shortLabel}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className={styles.openLink}>Открыть →</div>
    </article>
  );
}
