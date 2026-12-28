const formats = {
  /** 8 Apr 2024 */
  short: new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
  /** 8 April 2024 */
  long: new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
};

/** Formats an ISO date (YYYY-MM-DD) the same way on the server and in every browser. */
export function formatDate(isoDate: string, style: keyof typeof formats = "short") {
  return formats[style].format(new Date(`${isoDate}T00:00:00Z`));
}
