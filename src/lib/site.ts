/** Site-wide values. Change them here; pages and components read from this file. */

/** Where the "ইন্সটল করুন" buttons go. Empty until the owner provides the app's link. */
export const APP_URL: string = "/app/";

export const APP_NAME = "ভোটার লিস্ট";
export const APP_NAME_LATIN = "Votar list";
export const APP_TAGLINE = "ভোটার খোঁজা, টোকেন দেওয়া, হিসাব রাখা — এখন এক অ্যাপেই।";
export const DEVELOPER_NAME = "সাবিত হাফিজ্জী";
export const DEVELOPER_LINE = "আমি আপনাদেরই সন্তান";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

/** Formats a number with Bangla digits and thousands separators. */
export function toBn(value: number): string {
  return value.toLocaleString("en-US").replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}
