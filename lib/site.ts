// URL publique du site (utilisée pour le sitemap, les aperçus WhatsApp et Google).
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://boutique-pagnes.vercel.app").replace(/\/$/, "");
export const siteName = "Boutique de pagnes";
export const defaultOgImage = { url: "/og", width: 1200, height: 630, alt: "Boutique de pagnes — Sélection premium au Bénin" };
