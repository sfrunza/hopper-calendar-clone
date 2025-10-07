import { db } from "./db";
import { mockCalendarRates, type CalendarRatesMap } from "./mock-calendar-rates";
import { mockRates } from "./mock-rates";

export async function populate() {
  await populateRates()
  await populateCalendarRates()
}

async function populateRates() {
  const count = await db.rates.count()
  if (count === 0) {
    await db.rates.bulkPut(mockRates)
  }
}

async function populateCalendarRates() {
  const data = Object.values(mockCalendarRates)

  const count = await db.calendar_rates.count()
  if (count === 0) {
    await db.calendar_rates.bulkPut(data)
  }
}

export async function getCalendarRatesMap(): Promise<CalendarRatesMap> {
  const allRates = await db.calendar_rates.toArray()

  const ratesMap: CalendarRatesMap = allRates.reduce((acc, rate) => {
    acc[rate.date] = rate
    return acc
  }, {} as CalendarRatesMap)

  return ratesMap
}