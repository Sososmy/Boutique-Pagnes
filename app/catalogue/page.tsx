import CatalogueClient from "@/components/CatalogueClient";
import type { Metadata } from "next";
import { getProducts } from "@/lib/products";
import { defaultOgImage } from "@/lib/site";

export const metadata: Metadata = {
 title: "Catalogue",
 description: "Tous nos pagnes wax, bazin et de marque avec prix et disponibilité. Commandez en un clic sur WhatsApp.",
 alternates: { canonical: "/catalogue" },
 openGraph: { url: "/catalogue", title: "Catalogue des pagnes", images: [defaultOgImage] },
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function Catalogue({searchParams}:{searchParams:SearchParams}){
 const params=await searchParams;
 const products=await getProducts();
 return <main className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 lg:px-8 lg:pt-14">
  <h1 className="wide text-4xl font-[850] text-cloth sm:text-5xl">Catalogue</h1>
  <p className="mt-3 max-w-xl text-lg leading-8 text-muted">Tous les pagnes de la boutique avec leur prix. Ouvrez un modèle pour le réserver sur WhatsApp.</p>
  <div className="mt-8"><CatalogueClient products={products} initialType={first(params.type)} initialBrand={first(params.marque)}/></div>
 </main>
}
