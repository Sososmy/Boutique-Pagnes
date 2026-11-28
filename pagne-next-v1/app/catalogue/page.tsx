import CatalogueClient from "@/components/CatalogueClient";
import { getProducts } from "@/lib/products";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function Catalogue({searchParams}:{searchParams:SearchParams}){
 const params=await searchParams;
 const products=await getProducts();
 return <main>
  <section className="border-b border-black/7 bg-[#efe5d9]"><div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20"><p className="text-[10px] font-bold uppercase tracking-[.28em] text-[#9b4d2c]">Notre sélection</p><div className="mt-3 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"><h1 className="display-font text-5xl font-bold tracking-[-.05em] sm:text-6xl">Le catalogue</h1><p className="max-w-xl text-sm leading-7 text-[#6f635a]">Parcourez les modèles disponibles, comparez les styles et les prix, puis ouvrez le pagne qui vous intéresse pour commander sur WhatsApp.</p></div></div></section>
  <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14"><CatalogueClient products={products} initialType={first(params.type)} initialBrand={first(params.marque)}/></section>
 </main>
}
