export const examples = [
  {
    title: 'Format a date',
    code: `const date = Temporal.PlainDate.from('2026-10-23');

console.log(format(date, 'EEEE, MMMM d, yyyy'));
console.log(format(date, 'MMMM', { locale: 'es-UY' }));`,
  },
  {
    title: 'Add business days',
    code: `const date = Temporal.PlainDate.from('2026-10-23');

console.log(addBusinessDays(date, 1).toString());
console.log(addBusinessDays(date, -1).toString());
console.log(addBusinessDays(date, 1, { weekendDays: [5, 6] }).toString());`,
  },
  {
    title: 'Parse a date',
    code: `const reference = Temporal.PlainDate.from('2026-10-23');

for (const text of ['2024-02-29', '2025-02-29']) {
  const [error, date] = tryParse(text, 'yyyy-MM-dd', reference);
  console.log(text, error ? error.message : date.toString());
}`,
  },
  {
    title: 'View an instant in a time zone',
    code: `const instant = Temporal.Instant.from('2026-10-24T01:00Z');

for (const timeZone of ['UTC', 'America/Montevideo', 'Asia/Tokyo']) {
  console.log(timeZone, format(instant, 'yyyy-MM-dd HH:mm XXX', { timeZone }));
}`,
  },
  {
    title: 'List dates in an interval',
    code: `const interval = {
  start: Temporal.PlainDate.from('2026-10-23'),
  end: Temporal.PlainDate.from('2026-10-27'),
};

console.log(eachDayOfInterval(interval));
console.log(eachWeekendOfInterval(interval));`,
  },
  {
    title: 'Use the calendar adapters',
    code: `const date = Temporal.PlainDateTime.from('2026-10-23T12:30');
const calendarDate = calendar.toCalendarDate(date);

console.log(calendarDate.toString());
console.log(calendar.fromCalendarDate(calendarDate).toString());`,
  },
];
