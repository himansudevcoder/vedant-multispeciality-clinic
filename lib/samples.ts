/** Sample (demo) content shows in development, or on a staging deploy with NEXT_PUBLIC_SHOW_SAMPLES=true. It is hidden on the live site. */
export const SHOW_SAMPLES = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_SAMPLES === "true";
