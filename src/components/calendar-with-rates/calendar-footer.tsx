import { memo } from "react";
import { hexToRgb } from "@/lib/helpers";
import { type Rate } from "@/lib/mock-rates";
import { Skeleton } from "@/components/ui/skeleton";

export const CalendarFooter = memo(
  ({ rates }: { rates: Rate[] | undefined }) => {
    return (
      <div className="@container mt-4 border-t">
        <div className="flex flex-wrap items-center gap-3 pt-6">
          {!rates ? (
            <Skeleton className="h-5 w-full" />
          ) : (
            <>
              {rates &&
                rates.map((rate) => {
                  return (
                    <div key={rate.id} className="flex items-center gap-1">
                      <span
                        className="size-4 rounded-full"
                        style={{
                          backgroundColor: `rgba(${hexToRgb(rate?.color)}, 0.1)`,
                        }}
                      ></span>
                      <span
                        className="text-sm"
                        style={{
                          color: rate?.color,
                        }}
                      >
                        ${rate.amount}+
                      </span>
                    </div>
                  );
                })}
            </>
          )}
        </div>
      </div>
    );
  },
);
