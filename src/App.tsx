import { CalendarWithRates } from "@/components/calendar-with-rates/calendar-with-rates";
import { DatePickerWithRates } from "@/components/date-picker-with-rates";
import { EditCalendarRateDialog } from "@/components/edit-calendar-rate-dialog";
import { Button } from "@/components/ui/button";
import { db, resetDatabase } from "@/lib/db";
import { getCalendarRatesMap } from "@/lib/populate";
import { toLocalISODate } from "@/lib/utils";
import { useLiveQuery } from "dexie-react-hooks";
import { DatabaseIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import bgImage from "@/assets/bg-image.jpg";

export default function App() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [searchParams, setSearchParams] = useSearchParams();
  const dateParams = searchParams.get("date");

  const rates = useLiveQuery(async () => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return db.rates.toArray();
  }, []);

  const calendarRates = useLiveQuery(async () => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return getCalendarRatesMap();
  }, []);

  useEffect(() => {
    if (rates && calendarRates) {
      if (rates.length === 0 || Object.keys(calendarRates).length === 0) {
        resetDatabase();
      }
      return;
    }
  }, [rates, calendarRates]);

  return (
    <>
      <section className="relative flex min-h-screen flex-col items-center justify-center p-2">
        {/* Background Image */}
        <div className="absolute top-2 right-2 left-2 h-[694px] max-h-[694px] overflow-hidden rounded-4xl">
          <img
            alt="bg-image"
            src={bgImage}
            className="absolute inset-0 -z-10 size-full object-cover"
          />

          {/* Overlay to improve text readability */}
          <div className="absolute inset-0 bg-slate-900/30 mix-blend-multiply" />

          {/* Reset Database Button */}
          <div className="absolute top-4 right-4 z-10">
            <Button
              variant="ghost"
              onClick={resetDatabase}
              className="rounded-full border text-white"
              size="lg"
            >
              <DatabaseIcon />
              Reset Database
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="relative py-40 sm:py-32 lg:py-28">
          <div className="flex w-full flex-col items-center justify-center gap-4">
            {dateParams && (
              <EditCalendarRateDialog
                rates={rates}
                calendarRates={calendarRates}
              />
            )}
            <h1 className="text-3xl font-semibold text-white">
              Hopper's calendar clone
            </h1>
            <h2 className="text-lg font-semibold text-white">
              Client date picker
            </h2>

            <div>
              <DatePickerWithRates
                rates={rates}
                calendarRates={calendarRates}
                selected={selectedDate}
                onSelectDate={setSelectedDate}
              />
            </div>
            <h2 className="text-lg font-semibold text-white">
              Admin date-rate update
            </h2>
            <p className="text-sm text-white">
              fake delay 200ms added to simulate a real-world application
            </p>
            <CalendarWithRates
              rates={rates}
              calendarRates={calendarRates}
              isLoading={!calendarRates}
              onDayClick={(date) => {
                setSearchParams({
                  date: toLocalISODate(date),
                });
              }}
              showFooter={true}
              numberOfMonths={2}
              showOutsideDays={false}
              className="rounded-3xl border p-8 shadow-md [--cell-size:--spacing(9)] md:p-10 md:[--cell-size:--spacing(10)]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
