/**
 * D10: the booking link for the main offer page (/services/found-trusted-booked).
 * Empty: every main button opens the Free Growth Check dialog.
 * Filled (a full https link): every main button goes to this link instead.
 *
 * Kept in its own small file so client components can read it without pulling in all the service copy.
 */
export const BOOKING_URL = "";

/** Where a main button points, and whether a click opens the Growth Check dialog (src/components/GrowthCheck.tsx) */
export const primaryTarget = () => (BOOKING_URL ? { href: BOOKING_URL, growthCheck: false } : { href: "/contact", growthCheck: true });
