// Seasonal homepage promos: a slim strip in the header plus a one-time popup.
// Every live promo shows in both, side by side in the popup (stacked on phones).
// Each one switches itself off in the browser at its own `endsAt`, and any build
// after that date leaves it out of the page entirely.
// To add one: add an entry with a new `id` (visitors who closed the popup before
// see it again because of the new id), its artwork, link and `endsAt`.
// To take one down early: set its `endsAt` to a time in the past and push.
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

const openTable = (experienceId: number) =>
  `https://www.opentable.com/booking/experiences-availability?rid=2251&restref=2251&experienceId=${experienceId}&utm_source=external&utm_medium=referral&utm_campaign=shared`;

export interface Promo {
  id: string;
  endsAt: string;
  href: string;
  strip: { title: string; detail: string };
  menu?: { href: string; label: string };
  image: {
    webpSmall: { src: string; width: number };
    webpLarge: { src: string; width: number };
    jpg: string;
    width: number;
    height: number;
    alt: string;
  };
}

export const NEW_YEARS_EVE_ENDS = "2026-12-31T20:00:00-08:00"; // 8 PM Pacific, the last time OpenTable offers

export const PROMOS: Promo[] = [
  {
    id: "christmas-eve-2026",
    endsAt: "2026-12-24T20:00:00-08:00", // 8 PM Pacific on Christmas Eve, the last seating
    href: openTable(879883),
    strip: { title: "Christmas Eve", detail: "Dec 24 · Seatings 4 to 8 PM" },
    image: {
      webpSmall: { src: `${base}/promos/christmas-eve-2026-800.webp`, width: 800 },
      webpLarge: { src: `${base}/promos/christmas-eve-2026-1122.webp`, width: 1122 },
      jpg: `${base}/promos/christmas-eve-2026-1122.jpg`,
      width: 1122,
      height: 1402,
      alt: "Christmas Eve at Scott's Seafood San Jose. Thursday, December 24, 2026. Seatings from 4:00 to 8:00 PM. Holiday Dinner for Two. Also serving a limited à la carte menu of Scott's dinner favorites. Reserve your table.",
    },
  },
  {
    id: "new-years-eve-2026",
    endsAt: NEW_YEARS_EVE_ENDS,
    href: openTable(885307),
    strip: { title: "New Year's Eve", detail: "Dec 31 · Four courses, $95" },
    menu: { href: `${base}/menu/#new-years-eve`, label: "See the New Year's Eve menu" },
    image: {
      webpSmall: { src: `${base}/promos/new-years-eve-2026-800.webp`, width: 800 },
      webpLarge: { src: `${base}/promos/new-years-eve-2026-1080.webp`, width: 1080 },
      jpg: `${base}/promos/new-years-eve-2026-1080.jpg`,
      width: 1080,
      height: 1080,
      alt: "New Year's Eve Dinner at Scott's Seafood San Jose. Thursday, December 31, 2026. Four courses, $95 per person. Tax and gratuity not included. Reserve a table.",
    },
  },
];

export const livePromos = () => PROMOS.filter((p) => Date.now() < Date.parse(p.endsAt));
