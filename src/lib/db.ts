import Dexie, { type Table } from 'dexie';
import type { Rate } from './mock-rates';
import type { CalendarRate } from './mock-calendar-rates';
import { populate } from './populate';

const db = new Dexie('mockDB') as Dexie & {
  rates: Table<Rate, number>;
  calendar_rates: Table<CalendarRate, number>;
};

db.version(1).stores({
  rates: '++id',
  calendar_rates: '++id, date, rate_id, is_blocked'
});


export function resetDatabase() {
  return db.transaction('rw', db.rates, db.calendar_rates, async () => {
    await Promise.all(db.tables.map(table => table.clear()));
    await populate();
  });
}


export { db };