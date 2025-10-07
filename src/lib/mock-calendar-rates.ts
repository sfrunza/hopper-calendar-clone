export interface CalendarRate {
  id?: number;
  date: string;
  rate_id: number | null;
  is_blocked: boolean;
}

export type CalendarRatesMap = Record<string, CalendarRate>

export const mockCalendarRates = {
  "2025-10-01": {
    id: 405,
    date: "2025-10-01",
    rate_id: 5,
    is_blocked: false
  },
  "2025-10-02": {
    id: 409,
    date: "2025-10-02",
    rate_id: 3,
    is_blocked: false
  },
  "2025-10-03": {
    id: 411,
    date: "2025-10-03",
    rate_id: 2,
    is_blocked: false
  },
  "2025-10-04": {
    id: 412,
    date: "2025-10-04",
    rate_id: 4,
    is_blocked: false
  },
  "2025-10-05": {
    id: 423,
    date: "2025-10-05",
    rate_id: 5,
    is_blocked: false
  },
}