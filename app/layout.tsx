import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { whatsappNumber } from "@/data/products";
import "./globals.css";
import Header from "@/components/Header";
import { defaultOgImage, siteName, siteUrl } from "@/lib/site";

const description = "Wax, bazin et pagnes de marque au Bénin. Découvrez notre sélection et commandez facilement sur WhatsApp.";

export const metadata: Metadata = {
 metadataBase: new URL(siteUrl),
 title: { default: "Boutique de pagnes | Sélection premium au Bénin", template: `%s | ${siteName}` },
 description,
 alternates: { canonical: "/" },
 openGraph: { type: "website", locale: "fr_FR", siteName, url: "/", title: "Boutique de pagnes | Sélection premium au Bénin", description, images: [defaultOgImage] },
 twitter: { card: "summary_large_image" },
 verification: { google: "d6IG1sVTLbmB0jsu6qz0hmp14s5d_XRtqcd-sCWgpJw" },
};

export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="fr"><body><Header/>{children}<footer className="mt-16 border-t border-black/8 bg-[#17120e] text-[#f4eadf]"><div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:grid-cols-2 lg:px-8"><div><p className="text-sm font-extrabold uppercase tracking-[.18em]">Boutique de pagnes</p><p className="mt-3 max-w-sm text-xs leading-6 text-white/50">Des pagnes choisis avec soin pour révéler votre style, au quotidien comme pour les grandes occasions.</p></div><div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold sm:justify-end"><Link href="/">Accueil</Link><Link href="/catalogue">Catalogue</Link><Link href="/#boutique">La boutique</Link></div></div><div className="border-t border-white/10 px-5 py-5 text-center text-[10px] uppercase tracking-[.18em] text-white/35">© 2026 Boutique de pagnes · Tous droits réservés</div></footer><a className="floating-whatsapp" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer" aria-label="Commander sur WhatsApp"><MessageCircle size={23} fill="currentColor"/></a></body></html>
}
