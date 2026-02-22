export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
}

export const useCalendar = (
  month: number,
  year: number,
) => {
  // Store first day of month and calculate starting day of the week
  const firstDayOfMonth = new Date(year, month, 1);
  // Here, getDay() returns (0,6) for (Sunday,Saturday)
  const startingDay = firstDayOfMonth.getDay();

  const days: CalendarDay[] = [];

  // 1. Fill in padding days from the previous month
  const prevMonthLastDay = new Date(
    year,
    month,
    0,
  ).getDate();
  for (let i = startingDay - 1; i >= 0; i--) {
    days.push({
      date: new Date(year, month - 1, prevMonthLastDay - i),
      isCurrentMonth: false,
      isToday: false,
    });
  }

  // 2. Fill in days of the current month
  const lastDayOfMonth = new Date(
    year,
    month + 1,
    0,
  ).getDate();
  //   To get today's date to compare with calendar days
  const today = new Date();
  for (let i = 1; i <= lastDayOfMonth; i++) {
    const date = new Date(year, month, i);
    days.push({
      date,
      isCurrentMonth: true,
      isToday: date.toDateString() === today.toDateString(),
    });
  }

  // 3. Fill in padding days for the next month to complete the 6-row grid (42 days)
  const remainingDays = 42 - days.length;
  for (let i = 1; i <= remainingDays; i++) {
    days.push({
      date: new Date(year, month + 1, i),
      isCurrentMonth: false,
      isToday: false,
    });
  }

  return days;
};
