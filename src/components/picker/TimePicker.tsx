interface TimePickerProps {
  label: string;
  value: string; // "HH:mm" format
  onChange: (time: string) => void;
  minuteSpacing?: number; // in minutes, e.g., 15 for 15-minute intervals
}

export const TimePicker = ({
  label,
  value,
  onChange,
  minuteSpacing = 5,
}: TimePickerProps) => {
  // Generate hours (00-23) and minutes (00, 15, 30, 45) for simplicity
  const hours = Array.from({ length: 24 }, (_, i) =>
    i.toString().padStart(2, "0"),
  );
  const minutes = Array.from({ length: 60 / minuteSpacing }, (_, i) =>
    (i * minuteSpacing).toString().padStart(2, "0"),
  );

  const [h, m] = value.split(":");

  return (
    <div className=" flex flex-col gap-2">
      <span className="text-sm font-medium text-gray-700">
        {label}
      </span>
      <div className="flex gap-2">
        <select
          aria-label={`${label} hours`}
          value={h}
          onChange={(e) =>
            onChange(`${e.target.value}:${m}`)
          }
          className="border rounded-[var(--radius-interactive)] p-2 focus:ring-2 focus:ring-brand-primary outline-none">
          {hours.map((hour) => (
            <option
              key={hour}
              value={hour}>
              {hour}
            </option>
          ))}
        </select>
        <span className="self-center font-bold">:</span>
        <select
          aria-label={`${label} minutes`}
          value={m}
          onChange={(e) =>
            onChange(`${h}:${e.target.value}`)
          }
          className="border rounded-[var(--radius-interactive)] p-2 focus:ring-2 focus:ring-brand-primary outline-none">
          {minutes.map((min) => (
            <option
              key={min}
              value={min}>
              {min}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
