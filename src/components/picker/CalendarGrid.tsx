"use client";

import { cn } from "@/utils/cn";
import {
  ArrowLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react";
import React, { useRef, useState, useMemo } from "react";
import { start } from "repl";

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isDisabled: boolean;
}

interface CalendarGridProps {
  month: number;
  year: number;
  onSelect: (date: Date | null) => void;
  selectedRange: { start: Date | null; end: Date | null };
  minDate?: Date;
  maxDate?: Date;
}

export const CalendarGrid = ({
  month,
  year,
  onSelect,
  selectedRange,
  minDate,
  maxDate,
}: CalendarGridProps) => {
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [currentMonth, setCurrentMonth] = useState(month);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>(
    [],
  );

  /**
   * Manual calculation of the 42-day calendar grid
   * Ensures no silent coercion of dates [cite: 149]
   */
  const days = useMemo((): CalendarDay[] => {
    const calendar: CalendarDay[] = [];
    const firstDay = new Date(year, currentMonth, 1);
    const startDayOfWeek = firstDay.getDay();
    const today = new Date();

    // Fill previous month padding
    const prevMonthLastDay = new Date(
      year,
      currentMonth,
      0,
    ).getDate();
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      const date = new Date(
        year,
        currentMonth - 1,
        prevMonthLastDay - i,
      );
      calendar.push({
        date,
        isCurrentMonth: false,
        isToday: false,
        isDisabled: (minDate && date < minDate) || false,
      });
    }

    // Fill current month
    const lastDay = new Date(
      year,
      currentMonth + 1,
      0,
    ).getDate();
    for (let i = 1; i <= lastDay; i++) {
      const date = new Date(year, currentMonth, i);
      calendar.push({
        date,
        isCurrentMonth: true,
        isToday:
          date.toDateString() === today.toDateString(),
        isDisabled:
          (minDate && date < minDate) ||
          (maxDate && date > maxDate) ||
          false,
      });
    }

    // Fill next month padding to ensure 6 rows (42 cells)
    const remaining = 42 - calendar.length;
    for (let i = 1; i <= remaining; i++) {
      const date = new Date(year, currentMonth + 1, i);
      calendar.push({
        date,
        isCurrentMonth: false,
        isToday: false,
        isDisabled: (maxDate && date > maxDate) || false,
      });
    }

    return calendar;
  }, [currentMonth, year, minDate, maxDate]);

  /**
   * Full Keyboard Navigation logic (Non-Optional) [cite: 86, 132]
   */
  const handleKeyDown = (
    e: React.KeyboardEvent,
    index: number,
  ) => {
    let nextIndex = index;
    switch (e.key) {
      case "ArrowRight":
        nextIndex = Math.min(index + 1, 41);
        break;
      case "ArrowLeft":
        nextIndex = Math.max(index - 1, 0);
        break;
      case "ArrowDown":
        nextIndex = Math.min(index + 7, 41);
        break;
      case "ArrowUp":
        nextIndex = Math.max(index - 7, 0);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (!days[index]?.isDisabled)
          onSelect(days[index]!.date);
        return;
      default:
        return;
    }
    e.preventDefault();
    setFocusedIndex(nextIndex);
    buttonRefs.current[nextIndex]?.focus();
  };

  return (
    <div
      role="grid"
      aria-label="Calendar Selection"
      className="p-4 border border-[var(--color-border)] rounded-[var(--radius-interactive)] bg-white">
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={() =>
            setCurrentMonth((prev) => prev - 1)
          }>
          <ChevronLeftIcon className="text-black " />
        </button>
        <span className="text-sm font-medium text-gray-700">
          {new Date(year, currentMonth).toLocaleString(
            "default",
            {
              month: "long",
              year: "numeric",
            },
          )}
        </span>
        <button
          onClick={() =>
            setCurrentMonth((prev) => prev + 1)
          }>
          <ChevronRightIcon className="text-black " />
        </button>
      </div>
      {/* Grid Headers using design-token style abstractions [cite: 17] */}
      <div
        role="row"
        className="grid grid-cols-7 mb-2">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(
          (d) => (
            <div
              key={d}
              role="columnheader"
              className="text-center text-xs font-bold text-gray-500 uppercase">
              {d}
            </div>
          ),
        )}
      </div>

      {/* Main Grid Body  */}
      <div className="grid grid-cols-7 gap-x-0 gap-y-1">
        {days.map((day, index) => {
          const isSelected =
            selectedRange.start?.toDateString() ===
              day.date.toDateString() ||
            selectedRange.end?.toDateString() ===
              day.date.toDateString();

          return (
            <button
              key={day.date.toISOString()}
              ref={(el) => {
                buttonRefs.current[index] = el;
              }}
              role="gridcell"
              tabIndex={focusedIndex === index ? 0 : -1}
              aria-selected={isSelected}
              aria-disabled={day.isDisabled}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onClick={() => {
                if (day.isDisabled) return;
                if (isSelected) {
                  onSelect(null);
                } else {
                  onSelect(day.date);
                }
              }}
              className={`mx-1
                min-w-10 h-10 flex items-center justify-center text-sm rounded-md transition-all

              ${day.isCurrentMonth ? "text-gray-900" : "text-gray-300"}
              ${isSelected ? "bg-blue-600  font-bold" : "hover:bg-gray-100"}
              ${day.isDisabled ? "opacity-20 cursor-not-allowed" : "cursor-pointer"}
              ${day.date.toDateString() === new Date().toDateString() && " bg-emerald-400 "}
              ${selectedRange.start?.toDateString() === day.date.toDateString() && " bg-gradient-to-r from-blue-600 from-20% to-blue-300 to-0% "}              ${selectedRange.end?.toDateString() === day.date.toDateString() && "bg-gradient-to-l from-blue-600 from-20% to-blue-300 to-0% "}
              ${selectedRange.start && selectedRange.end && selectedRange.start <= day.date && selectedRange.end >= day.date && "bg-blue-300 bg-opacity-20"}
              focus:ring-2 focus:ring-blue-500 outline-none

              `}>
              {day.date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
};
