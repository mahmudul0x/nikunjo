import { getRoom } from "@/data/rooms";

export type AvailabilityResult =
  | {
      available: true;
      nights: number;
      nightly: number;
      subtotal: number;
      taxes: number;
      total: number;
      currency: "BDT";
      seasonLabel: string;
    }
  | {
      available: false;
      reason: string;
      suggestion?: string;
    };

// Hard-coded blackout ranges (sold-out feel)
const blackouts: Array<[string, string]> = [
  ["2026-12-24", "2026-12-31"],
  ["2026-04-12", "2026-04-15"],
];

const inRange = (d: Date, start: string, end: string) =>
  d >= new Date(start) && d <= new Date(end);

const seasonMultiplier = (d: Date) => {
  const m = d.getMonth(); // 0-11
  if (m >= 10 || m <= 1) return { mult: 1.25, label: "Peak season (Nov–Feb)" };
  if (m >= 5 && m <= 7) return { mult: 0.85, label: "Monsoon offer (Jun–Aug)" };
  return { mult: 1.0, label: "Standard season" };
};

export function checkAvailability(
  roomSlug: string,
  checkIn: string,
  checkOut: string,
  _guests: number,
): AvailabilityResult {
  const room = getRoom(roomSlug);
  if (!room) return { available: false, reason: "Villa not found." };
  if (!checkIn || !checkOut)
    return { available: false, reason: "Please choose check-in and check-out dates." };

  const ci = new Date(checkIn);
  const co = new Date(checkOut);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (ci < today) return { available: false, reason: "Check-in cannot be in the past." };
  if (co <= ci) return { available: false, reason: "Check-out must be after check-in." };

  const nights = Math.round((co.getTime() - ci.getTime()) / (1000 * 60 * 60 * 24));
  if (nights > 14)
    return { available: false, reason: "Maximum stay is 14 nights. Contact us for longer stays." };

  for (const [s, e] of blackouts) {
    if (inRange(ci, s, e) || inRange(co, s, e))
      return {
        available: false,
        reason: "This villa is fully booked for the dates selected.",
        suggestion: "Try shifting dates by a few days, or message us on WhatsApp.",
      };
  }

  const { mult, label } = seasonMultiplier(ci);
  const nightly = Math.round(room.price * mult);
  const subtotal = nightly * nights;
  const taxes = Math.round(subtotal * 0.15);
  const total = subtotal + taxes;

  return {
    available: true,
    nights,
    nightly,
    subtotal,
    taxes,
    total,
    currency: "BDT",
    seasonLabel: label,
  };
}

export const fmtBDT = (n: number) =>
  "৳ " + n.toLocaleString("en-BD", { maximumFractionDigits: 0 });
