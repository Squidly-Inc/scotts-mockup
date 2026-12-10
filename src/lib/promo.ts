// Seasonal homepage promo: a slim strip in the header plus a one-time popup.
// Both pieces switch themselves off in the browser at `endsAt`, and any build
// after that date leaves them out of the page entirely.
// For the next promo: change `id` (so visitors who closed the last one see the
// new one), `endsAt`, `href`, the strip text and the image block.
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const PROMO = {
  id: "christmas-eve-2026",
  endsAt: "2026-12-24T20:00:00-08:00", // 8 PM Pacific on Christmas Eve, the last seating
  href: "https://www.opentable.com/booking/experiences-availability?rid=2251&restref=2251&experienceId=879883&utm_source=external&utm_medium=referral&utm_campaign=shared",
  strip: {
    title: "Christmas Eve at Scott's",
    detail: "Thursday, Dec 24 · Seatings 4 to 8 PM",
    cta: "Reserve your table",
  },
  image: {
    webpSmall: { src: `${base}/promos/christmas-eve-2026-800.webp`, width: 800 },
    webpLarge: { src: `${base}/promos/christmas-eve-2026-1122.webp`, width: 1122 },
    jpg: `${base}/promos/christmas-eve-2026-1122.jpg`,
    width: 1122,
    height: 1402,
    maxWidth: 600, // widest the popup is shown, in CSS px (720 suits landscape art, 600 portrait)
    dark: true, // dark artwork: the close button is drawn light so it stays visible
    alt: "Christmas Eve at Scott's Seafood San Jose. Thursday, December 24, 2026. Seatings from 4:00 to 8:00 PM. Holiday Dinner for Two. Also serving a limited à la carte menu of Scott's dinner favorites. Reserve your table.",
  },
};

export const promoLive = () => Date.now() < Date.parse(PROMO.endsAt);
