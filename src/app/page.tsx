import { RangePicker } from "@/components/picker/RangePIcker";

export default function Home() {
  return (
    <div className="flex w-full items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex  w-fit max-w-4xl flex-col items-center justify-between p-4 bg-white dark:bg-black sm:items-start">
        <h1 className="text-2xl font-bold mb-8">
          Timezone Range Picker
        </h1>
        {/* Pass the required timezone prop as defined in Step 10 */}
        <RangePicker
          timezone="Asia/Kolkata"
          minuteSpacing={1}
          locale="en-IN"
        />
      </main>
    </div>
  );
}
