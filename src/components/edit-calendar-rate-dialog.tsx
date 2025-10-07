import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Field,
  FieldContent,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { db } from "@/lib/db";
import { hexToRgb } from "@/lib/helpers";
import {
  type CalendarRate,
  type CalendarRatesMap,
} from "@/lib/mock-calendar-rates";
import { type Rate } from "@/lib/mock-rates";
import { parseLocalISODate } from "@/lib/utils";
import { LoaderCircleIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { toast } from "sonner";
import { DEFAULT_RATE_ID } from "./calendar-with-rates/config";

const BLOCKED_RATE_ID = 0;

export function EditCalendarRateDialog({
  rates,
  calendarRates,
}: {
  rates: Rate[] | undefined;
  calendarRates: CalendarRatesMap | undefined;
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const dateParams = searchParams.get("date");
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [date, setDate] = useState<string | null>(null);
  const [selectedValue, setSelectedValue] = useState<string>(
    DEFAULT_RATE_ID.toString(),
  );

  // Memoize the rates array to avoid recreating on every render
  const dbRates = useMemo(() => {
    if (!rates) return null;
    return [
      ...rates,
      {
        id: BLOCKED_RATE_ID,
        name: "Blocked",
        is_blocked: true,
        color: "#000000",
      },
    ];
  }, [rates]);

  // const calendarRates: CalendarRatesMap = mockCalendarRates;

  // Memoize calendar rate lookup
  const calendarRate: CalendarRate | null = useMemo(() => {
    if (!date) return null;
    return calendarRates?.[date] ?? null;
  }, [date, calendarRates]);

  useEffect(() => {
    if (dateParams) {
      setDate(dateParams);
      setIsOpen(true);
    }
  }, [dateParams]);

  useEffect(() => {
    if (calendarRate) {
      const value = calendarRate.rate_id
        ? calendarRate.rate_id.toString()
        : "0";
      setSelectedValue(value);
    } else {
      setSelectedValue(DEFAULT_RATE_ID.toString());
    }
  }, [calendarRate]);

  function handleCancel() {
    setIsOpen(false);
    setSearchParams();
  }

  async function handleSaveRate(id: number, newRateId: number) {
    if (!date) return;
    const isBlocked = newRateId === BLOCKED_RATE_ID;
    const newData: Partial<CalendarRate> = {
      rate_id: isBlocked ? null : newRateId,
      is_blocked: isBlocked,
    };

    if (id) {
      await db.calendar_rates.update(id, newData);
      toast(
        <div className="rounded-md p-2 text-sm">
          <div className="min-w-full overflow-x-auto">
            <span className="text-muted-foreground">
              // updateCalendarRateMutation
            </span>
            <pre className="w-full overflow-x-auto">
              <code>{JSON.stringify({ date, ...newData }, null, 2)}</code>
            </pre>
          </div>
        </div>,
      );
    } else {
      await db.calendar_rates.add({
        date: date,
        rate_id: isBlocked ? null : newRateId,
        is_blocked: isBlocked,
      });
      toast(
        <div className="rounded-md p-2 text-sm">
          <div className="min-w-full overflow-x-auto">
            <span className="text-muted-foreground">
              // createCalendarRateMutation
            </span>
            <pre className="w-full overflow-x-auto">
              <code>{JSON.stringify({ date, ...newData }, null, 2)}</code>
            </pre>
          </div>
        </div>,
      );
    }
  }

  // Memoize formatted date for dialog title
  const formattedDate = useMemo(() => {
    if (!date) return "";
    return parseLocalISODate(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }, [date]);

  return (
    <Dialog open={isOpen} onOpenChange={handleCancel}>
      <DialogContent className="rounded-3xl sm:max-w-xs">
        <DialogHeader>
          <DialogTitle>{formattedDate}</DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>
        <FieldGroup>
          <FieldSet>
            <RadioGroup
              value={selectedValue}
              onValueChange={(value) => {
                setSelectedValue(value);
                const rateId = parseInt(value);
                if (calendarRate) {
                  handleSaveRate(calendarRate.id!, rateId);
                } else {
                  handleSaveRate(BLOCKED_RATE_ID, rateId);
                }
              }}
            >
              {!dbRates ? (
                <div className="flex min-h-90 items-center justify-center">
                  <LoaderCircleIcon className="h-4 w-4 animate-spin" />
                </div>
              ) : (
                <>
                  {dbRates.map((rate) => (
                    <FieldLabel
                      className="has-[>[data-slot=field]]:rounded-xl"
                      key={rate.id}
                      htmlFor={rate.name}
                      style={{
                        color: rate.color,
                        backgroundColor: `rgba(${hexToRgb(rate.color)}, 0.1)`,
                      }}
                    >
                      <Field orientation="horizontal">
                        <FieldContent>
                          <FieldTitle>
                            {rate.name}{" "}
                            <span
                              className="size-2 rounded-full"
                              style={{
                                backgroundColor: rate.color,
                              }}
                            ></span>
                          </FieldTitle>
                        </FieldContent>
                        <RadioGroupItem
                          value={rate.id.toString()}
                          id={rate.name}
                        />
                      </Field>
                    </FieldLabel>
                  ))}
                </>
              )}
            </RadioGroup>
          </FieldSet>
        </FieldGroup>
      </DialogContent>
    </Dialog>
  );
}
