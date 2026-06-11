export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.enervia.org"
).replace(/\/$/, "");

export const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
