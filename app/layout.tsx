import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { defaultOgImage, siteName, siteUrl } from "@/lib/site";

const description = "Wax, bazin et pagnes de marque en stock au Bénin. Consultez les prix et la disponibilité, puis réservez sur WhatsApp.";

export const metadata: Metadata = {
 metadataBase: new URL(siteUrl),
 title: { default: "Boutique de pagnes au Bénin : wax, bazin, prix et disponibilité", template: `%s | ${siteName}` },
 description,
 alternates: { canonical: "/" },
 openGraph: { type: "website", locale: "fr_FR", siteName, url: "/", title: "Boutique de pagnes au Bénin : wax, bazin, prix et disponibilité", description, images: [defaultOgImage] },
 twitter: { card: "summary_large_image" },
 verification: { google: "d6IG1sVTLbmB0jsu6qz0hmp14s5d_XRtqcd-sCWgpJw" },
};

export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="fr"><body><a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2">Aller au contenu</a><Header/><div id="contenu">{children}</div><Footer/></body></html>
}
