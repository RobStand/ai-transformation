import type { BusinessCaseInputs } from "./types";

/** Encode inputs into a single URL-safe query param value. */
export function encodeInputs(inputs: BusinessCaseInputs): string {
  const json = JSON.stringify(inputs);
  if (typeof window === "undefined") {
    return Buffer.from(json, "utf-8").toString("base64url");
  }
  // Browser: UTF-8 safe base64url.
  const b64 = btoa(unescape(encodeURIComponent(json)));
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** Decode inputs from the query param value. Returns null if invalid. */
export function decodeInputs(value: string): BusinessCaseInputs | null {
  try {
    let b64 = value.replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    const json = decodeURIComponent(escape(atob(b64)));
    return JSON.parse(json) as BusinessCaseInputs;
  } catch {
    return null;
  }
}
