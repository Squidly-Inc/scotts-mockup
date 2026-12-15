// Short-lived holiday hours. Shown under the regular hours on the home page,
// the contact page and the footer, and added to the structured data and
// llms.txt. Each day drops off by itself at the end of that day (Pacific
// time): in the browser straight away, and in any build after that.
// For the next holiday: add to the `days` list. Dates here are in winter
// (Pacific Standard Time); change PACIFIC_OFFSET for a summer holiday.
type HolidayDay = {
  name: string;
  date: string; // yyyy-mm-dd, for the structured data and the cut-off
  label: string; // how the date reads on the page
  hours: string; // how the hours read on the page
  plain: string; // the same in plain text, for llms.txt
  opens?: string; // 24h; leave both out for a day the restaurant is closed
  closes?: string;
};

const PACIFIC_OFFSET = "-08:00";

export const HOLIDAY_DAYS: HolidayDay[] = [
  {
    name: "Christmas Eve",
    date: "2026-12-24",
    label: "Thu, Dec 24",
    hours: "Dinner only, 4:00 – 8:00 PM",
    plain: "dinner only, 4:00-8:00 PM",
    opens: "16:00",
    closes: "20:00",
  },
  {
    name: "Christmas Day",
    date: "2026-12-25",
    label: "Fri, Dec 25",
    hours: "Closed",
    plain: "closed",
  },
  {
    name: "New Year's Eve",
    date: "2026-12-31",
    label: "Thu, Dec 31",
    hours: "Dinner only, 4:00 – 9:30 PM",
    plain: "dinner only, 4:00-9:30 PM",
    opens: "16:00",
    closes: "21:30",
  },
];

// Midnight Pacific at the end of the day, as an ISO string.
export const dayEndsAt = (d: HolidayDay) =>
  new Date(Date.parse(`${d.date}T00:00:00${PACIFIC_OFFSET}`) + 24 * 60 * 60 * 1000).toISOString();

// The days that are not over yet.
export const liveHolidayDays = () => HOLIDAY_DAYS.filter((d) => Date.now() < Date.parse(dayEndsAt(d)));
