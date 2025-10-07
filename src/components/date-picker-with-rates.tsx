import { CalendarWithRates } from "@/components/calendar-with-rates/calendar-with-rates";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { CalendarRatesMap } from "@/lib/mock-calendar-rates";
import type { Rate } from "@/lib/mock-rates";
import { parseLocalISODate } from "@/lib/utils";
import { ChevronDownIcon } from "lucide-react";
import { useMemo, useState } from "react";

interface DatePickerWithRatesProps {
  rates: Rate[] | undefined;
  calendarRates: CalendarRatesMap | undefined;
  id?: string;
  selected: Date | undefined;
  onSelectDate: (date: Date) => void;
}

export function DatePickerWithRates({
  rates,
  calendarRates,
  id,
  selected,
  onSelectDate,
  ...props
}: DatePickerWithRatesProps) {
  const [open, setOpen] = useState(false);

  // Memoize formatted date for dialog title
  const formattedDate = useMemo(() => {
    if (!selected) return "Select date";
    return selected.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }, [selected]);

  const disabledDates = useMemo(() => {
    return Object.values(calendarRates ?? {})
      .map((rate) => (rate.is_blocked ? parseLocalISODate(rate.date) : null))
      .filter((date) => date !== null);
  }, [calendarRates]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          variant="outline"
          size="lg"
          className="justify-between rounded-full font-normal"
        >
          {formattedDate}
          <ChevronDownIcon />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-auto overflow-hidden rounded-3xl p-2"
        align="start"
      >
        <CalendarWithRates
          rates={rates}
          calendarRates={calendarRates}
          showFooter={true}
          selected={selected}
          isLoading={!calendarRates}
          onDayClick={(date) => {
            onSelectDate(date);
            setOpen(false);
          }}
          modifiers={{
            disabled: disabledDates,
          }}
          modifiersClassNames={{
            disabled:
              "[&>button]:line-through opacity-50 hover:cursor-not-allowed",
          }}
          defaultMonth={selected}
          showOutsideDays={false}
          {...props}
        />
      </PopoverContent>
    </Popover>
  );
}
