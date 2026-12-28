const longDate = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "long",
  timeZone: "UTC",
});

/** Formats a YYYY-MM-DD date, such as "28 December 2026". */
export function formatDate(date: string) {
  return longDate.format(new Date(date));
}
