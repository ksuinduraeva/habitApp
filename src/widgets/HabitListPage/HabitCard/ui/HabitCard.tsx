import type { JSX } from "react";
import type {
  MouseEvent as ReactMouseEvent,
  KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../../../shared/providers/store/hooks.ts";
import { updateHabit } from "../../../../entities/habit/model/slice.ts";
import styles from "./HabitCard.module.css";
import type { Habit } from "../../../../entities/habit/model/types.ts";
import { getLastDates, formatDDMM } from "../../../../shared/lib/date";

interface HabitCardProperties {
  habit: Habit;
}

export default function HabitCard({ habit }: HabitCardProperties): JSX.Element {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const lastDates = getLastDates(5);

  const handleCardClick = (): void => {
    navigate(`/habit/${habit.id}`);
  };

  const handleCheckboxClick = (
    mouseEvent: ReactMouseEvent<HTMLInputElement>,
    dateString: string,
  ): void => {
    mouseEvent.stopPropagation();

    const isCompleted = habit.completedDates.includes(dateString);
    const newCompletedDates = isCompleted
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

  const onCardKey = (keyboardEvent: ReactKeyboardEvent<HTMLElement>): void => {
    if (keyboardEvent.key === "Enter") handleCardClick();
  };

  return (
    <article
      className={styles.habitCard}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={onCardKey}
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
          {lastDates.map((dateString) => {
            const isChecked = habit.completedDates.includes(dateString);
            const shortLabel = formatDDMM(dateString);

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
