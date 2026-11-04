// Seasonal homepage promo: a slim strip in the header plus a one-time popup.
// Both pieces switch themselves off in the browser at `endsAt`, and any build
// after that date leaves them out of the page entirely.
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const PROMO = {
  id: "thanksgiving-2026",
  endsAt: "2026-11-26T20:00:00-08:00", // 8 PM Pacific, when Thanksgiving service ends
  href: "https://www.opentable.com/booking/experiences-availability?rid=2251&restref=2251&experienceId=836064&utm_source=external&utm_medium=referral&utm_campaign=shared",
  strip: {
    title: "Thanksgiving at Scott's",
    detail: "Thursday, Nov 26 · 11 AM to 8 PM",
    cta: "Reserve your table",
  },
  image: {
    webp800: `${base}/promos/thanksgiving-2026-800.webp`,
    webp1400: `${base}/promos/thanksgiving-2026-1400.webp`,
    jpg1400: `${base}/promos/thanksgiving-2026-1400.jpg`,
    width: 1400,
    height: 990,
    alt: "Thanksgiving at Scott's Seafood. Thursday, November 26, 2026, 11:00 AM to 8:00 PM. Enjoy Thanksgiving favorites alongside a limited selection of Scott's regular menu. Reserve your table.",
  },
};

export const promoLive = () => Date.now() < Date.parse(PROMO.endsAt);
