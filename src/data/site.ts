/**
 * Public address of your deployed portfolio, used for the sitemap, robots.txt and
 * social/Google metadata. Set it once: either edit the fallback below, or (better)
 * add NEXT_PUBLIC_SITE_URL in your hosting dashboard (e.g. Vercel → Settings → Environment Variables).
 * No trailing slash.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://danieldaveumali.vercel.app").replace(/\/$/, "");

/** Token from Google Search Console → "HTML tag" verification (the content="..." value). Optional. */
export const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ?? "253xkqIouzFU3DV1b0aGFrx7c0ytz0yvITJrxfaiSKk";
