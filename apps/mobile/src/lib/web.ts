import { Platform } from "react-native";

/** True when running in a browser (joincowry.com/app), not the store app. */
export const isWeb = Platform.OS === "web";

/**
 * The phone's OS, also when the app runs in a phone's browser.
 * Null on a computer, where the eSIM is installed by scanning the QR code.
 */
export function deviceOS(): "ios" | "android" | null {
  if (Platform.OS === "ios" || Platform.OS === "android") return Platform.OS;
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return "android";
  // iPadOS reports itself as a Mac; touch support tells them apart.
  if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  return null;
}

/** Leaves the web app for another page (Stripe Checkout) in the same tab. */
export function goTo(url: string): void {
  window.location.assign(url);
}
