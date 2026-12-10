// Short-lived holiday hours. Shown under the regular hours on the home page,
// the contact page and the footer, and added to the structured data and
// llms.txt. The visible note removes itself in the browser at `endsAt`, and
// any build after that leaves all of it out.
// For the next holiday: change `endsAt` and the `days` list.
type HolidayDay = {
  name: string;
  date: string; // yyyy-mm-dd, for the structured data
  label: string; // how the date reads on the page
  hours: string; // how the hours read on the page
  plain: string; // the same in plain text, for llms.txt
  opens?: string; // 24h; leave both out for a day the restaurant is closed
  closes?: string;
};

export const HOLIDAY_HOURS: { endsAt: string; days: HolidayDay[] } = {
  endsAt: "2026-12-26T00:00:00-08:00", // midnight Pacific at the end of Christmas Day
  days: [
    {
      name: "Christmas Eve",
      date: "2026-12-24",
      label: "Thu, Dec 24",
      hours: "Dinner 4:00 – 8:00 PM",
      plain: "dinner 4:00-8:00 PM",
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
  ],
};

export const holidayHoursLive = () => Date.now() < Date.parse(HOLIDAY_HOURS.endsAt);
