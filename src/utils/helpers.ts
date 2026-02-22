export const combineDateAndTimeToUTC = (
  date: Date,
  timeStr: string, // "HH:mm"
  timeZone: string,
): Date => {
  const [hours, minutes] = timeStr.split(":").map(Number);

  // 1. Create a Date object representing the YYYY-MM-DD HH:mm in UTC first
  // We use UTC as a stable baseline to calculate the offset shift
  const year = date.getFullYear();
  const month = date.getMonth(); // 0-indexed
  const day = date.getDate();

  // This is NOT the final time; it's a "wall clock" representation in UTC
  const utcDate = new Date(
    Date.UTC(year, month, day, hours, minutes),
  );

  // 2. Use Intl.DateTimeFormat to see what the "wall clock" time would be in the target TZ
  // if the actual time were that UTC baseline.
  const formatter = new Intl.DateTimeFormat("en-IN", {
    timeZone,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(utcDate);
  const getPart = (type: string) =>
    parseInt(
      parts.find((p) => p.type === type)?.value || "0",
    );

  // 3. Construct a new Date using the parts produced by the formatter
  const tzDate = Date.UTC(
    getPart("year"),
    getPart("month") - 1,
    getPart("day"),
    getPart("hour") === 24 ? 0 : getPart("hour"),
    getPart("minute"),
  );

  // 4. The difference between our UTC baseline and the formatted TZ date is the offset
  const offset = utcDate.getTime() - tzDate;

  // 5. Apply that offset to the original UTC baseline to get the true UTC Date
  return new Date(utcDate.getTime() + offset);
};

export const isDateDisabled = (
  date: Date,
  minDate?: Date,
  maxDate?: Date,
  blackoutDates: Date[] = [],
): boolean => {
  // 1. Check Min Date constraint
  if (
    minDate &&
    date < new Date(minDate.setHours(0, 0, 0, 0))
  )
    return true;

  // 2. Check Max Date constraint
  if (
    maxDate &&
    date > new Date(maxDate.setHours(23, 59, 59, 999))
  )
    return true;

  // 3. Check Blackout Dates (specific forbidden dates)
  return blackoutDates.some(
    (blackout) =>
      blackout.toDateString() === date.toDateString(),
  );
};

export const formatDateTimeToLocale = (
  date: Date,
  timeZone: string,
  locale: string,
): string => {
  return new Intl.DateTimeFormat(locale, {
    timeZone,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true, // Shows AM/PM
  }).format(date);
};
