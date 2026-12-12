// ---------------------------------------------------------------------------
// Hilltop shared restaurant information.
// Edit details HERE and they update everywhere on the site (header, footer,
// Contact page, homepage, banquet form and Google structured data).
// ---------------------------------------------------------------------------
export const site = {
  name: 'Hilltop Restaurant · Bar · Banquet',
  shortName: 'Hilltop Restaurant',
  url: 'https://www.hilltopct.net',

  street: '39 Adamec Road',
  city: 'Willington',
  state: 'CT',
  zip: '06279',
  address: '39 Adamec Road, Willington, CT 06279',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hilltop+Restaurant+39+Adamec+Road+Willington+CT+06279',

  phone: '860-477-1054',
  phoneHref: 'tel:+18604771054',
  banquetEmail: 'hilltopbanquets@gmail.com',

  // Shown on the Contact page, homepage and footer.
  hours: [
    ['Monday–Wednesday', '11:00 AM–9:00 PM'],
    ['Thursday–Friday', '11:00 AM–10:00 PM'],
    ['Saturday', '8:00 AM–10:00 PM'],
    ['Sunday', '8:00 AM–9:00 PM'],
  ],
  hoursNote: 'Bar hours may be extended when business is busy.',
  // Same hours in the 24-hour format Google reads. Keep in step with `hours` above.
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday'], opens: '11:00', closes: '21:00' },
    { days: ['Thursday', 'Friday'], opens: '11:00', closes: '22:00' },
    { days: ['Saturday'], opens: '08:00', closes: '22:00' },
    { days: ['Sunday'], opens: '08:00', closes: '21:00' },
  ],

  // TODO BEFORE LAUNCH: paste the direct HILLTOP SpotOn ordering URL here
  // (not Ellington Pizza's). While this is empty, the header button reads
  // "Call to Order" and dials the restaurant. Once filled in, it reads
  // "Order Online" and opens SpotOn in a new tab — no other file needs editing.
  orderUrl: '',

  // Social media (Contact page). CONFIRM these links open your real pages.
  social: {
    facebook: 'https://www.facebook.com/hilltopwillington',
    instagram: 'https://www.instagram.com/hilltopwillington',
    handle: 'Hilltop Willington',
    instagramHandle: '@hilltopwillington',
  },

  // Sister restaurants (Our Story page).
  family: [
    {
      name: 'Ellington Pizza Restaurant',
      logo: '/assets/ellington-oven-red.svg',
      street: '188 Windsorville Road',
      cityLine: 'Ellington, CT 06029',
      phone: '860-872-3554',
      phoneHref: 'tel:+18608723554',
      website: 'https://www.ellingtonpizzarestaurant.com/',
    },
    {
      name: 'Beni’s Restaurant',
      logo: '/assets/benis-badge-forest.svg',
      street: '1280 Hartford Turnpike',
      cityLine: 'Vernon, CT 06066',
      phone: '860-875-4443',
      phoneHref: 'tel:+18608754443',
      website: 'https://www.benisct.com/',
    },
  ],
};
