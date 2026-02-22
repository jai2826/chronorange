"use client";

import { combineDateAndTimeToUTC } from "@/utils/helpers";
import { useState } from "react";
import { CalendarGrid } from "./CalendarGrid";
import { TimePicker } from "./TimePicker";

interface RangePickerProps {
  timezone: string;
  locale?: string;
  hour12?: boolean;
  minuteSpacing: number; // in minutes, e.g., 15 for 15-minute intervals
  minDate?: Date;
  maxDate?: Date;
  blackoutDates?: Date[];
}

export const RangePicker = ({
  timezone = "Asia/Kolkata",
  locale = "en-IN",
  hour12 = true,
  minuteSpacing,
  minDate,
  maxDate,
  blackoutDates,
}: RangePickerProps) => {
  // State for the raw Date objects from the calendar
  const [startData, setStartData] = useState<{
    date: Date | null;
    time: string;
  }>({
    date: null,
    time: "00:00",
  });
  const [endData, setEndData] = useState<{
    date: Date | null;
    time: string;
  }>({
    date: null,
    time: "23:00",
  });

  const startInstant = startData.date
    ? combineDateAndTimeToUTC(
        startData.date,
        startData.time,
        timezone,
      )
    : null;

  const endInstant = endData.date
    ? combineDateAndTimeToUTC(
        endData.date,
        endData.time,
        timezone,
      )
    : null;

  return (
    <div className="space-y-6 p-6 border rounded-[var(--radius-interactive)] bg-white">
      <div className="flex flex-col md:flex-row gap-8 justify-center">
        <div className="space-y-4">
          <h3 className="text-gray-800 font-bold">
            Start Range
          </h3>
          <TimePicker
            label="Start Time"
            value={startData.time}
            onChange={(t) =>
              setStartData((prev) => ({ ...prev, time: t }))
            }
            minuteSpacing={minuteSpacing}
          />
          <CalendarGrid
            month={new Date().getMonth()}
            year={2026}
            onSelect={(d) =>
              setStartData((prev) => ({ ...prev, date: d }))
            }
            selectedRange={{
              start: startData.date,
              end: endData.date,
            }}
          />
        </div>

        {/* End Selection Section  */}
        <div className="space-y-4">
          <h3 className="text-gray-800 font-bold">
            End Range
          </h3>
          <TimePicker
            label="End Time"
            value={endData.time}
            onChange={(t) =>
              setEndData((prev) => ({ ...prev, time: t }))
            }
            minuteSpacing={minuteSpacing}
          />
          <CalendarGrid
            month={new Date().getMonth() + 1}
            year={2026}
            onSelect={(d) =>
              setEndData((prev) => ({ ...prev, date: d }))
            }
            selectedRange={{
              start: startData.date,
              end: endData.date,
            }}
          />
        </div>
      </div>

      {startInstant &&
        endInstant &&
        startInstant > endInstant && (
          <p
            className="text-red-600 font-medium"
            role="alert">
            Error: Start time must be before end time.
          </p>
        )}
      {startInstant &&
        endInstant &&
        startInstant <= endInstant && (
          <p
            className="text-green-600 font-medium"
            role="alert">
            Selected Time Range:{" "}
            {startInstant?.toLocaleString(locale, {
              hour12: hour12,
            })}{" "}
            -
            {endInstant?.toLocaleString(locale, {
              hour12: hour12,
            })}
          </p>
        )}
    </div>
  );
};
