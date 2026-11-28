import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { formatPrice, whatsappLink } from "@/data/products";
import { getProductBySlug, getProducts } from "@/lib/products";
import { defaultOgImage, siteName, siteUrl } from "@/lib/site";
import ProductImage from "@/components/ProductImage";
import ProductCard from "@/components/ProductCard";
import Selvage from "@/components/Selvage";
import { ArrowLeft, MessageCircle } from "lucide-react";

type Params = Promise<{ slug: string }>;

// Titre, description et photo affichés quand on partage le lien (WhatsApp, Facebook, Google).
export async function generateMetadata({params}:{params:Params}):Promise<Metadata>{
 const {slug}=await params; const p=await getProductBySlug(slug);
 if(!p) return { title: "Pagne introuvable", robots: { index: false } };
 const title=`${p.name} — ${formatPrice(p.price)}`;
 const description=(p.description||`${p.type} ${p.brand}, référence ${p.reference}.`)+(p.available?" Disponible, commande sur WhatsApp.":" Actuellement épuisé.");
 // Sans vraie photo, on utilise l'image d'aperçu générale du site.
 const images=p.image.startsWith("http")?[{url:p.image,alt:`Pagne ${p.name}`}]:[defaultOgImage];
 return {
  title, description,
  alternates: { canonical: `/produit/${p.slug}` },
  openGraph: { type: "website", url: `/produit/${p.slug}`, title, description, images },
  twitter: { card: "summary_large_image", title, description, images: images.map(i=>i.url) },
 };
}

export default async function ProductPage({params}:{params:Params}){
 const {slug}=await params; const p=await getProductBySlug(slug); if(!p) notFound();
 const msg=`Bonjour, je voudrais réserver ce pagne :\nRéférence : ${p.reference}\nNom : ${p.name}\nPrix : ${formatPrice(p.price)}\nLien : ${siteUrl}/produit/${p.slug}\n\nEst-il toujours disponible ?`;
 const family=(t:string)=>t.trim().split(/\s+/)[0];
 const others=(await getProducts()).filter(o=>o.slug!==p.slug&&family(o.type)===family(p.type)).slice(0,3);

 // Données structurées : Google peut afficher le prix et la disponibilité dans ses résultats.
 const jsonLd={
  "@context":"https://schema.org","@type":"Product",
  name:p.name, sku:p.reference, description:p.description||undefined,
  brand:{"@type":"Brand",name:p.brand}, category:p.type,
  ...(p.image.startsWith("http")?{image:[p.image]}:{}),
  offers:{"@type":"Offer",url:`${siteUrl}/produit/${p.slug}`,priceCurrency:"XOF",price:p.price,
   availability:p.available?"https://schema.org/InStock":"https://schema.org/OutOfStock",
   seller:{"@type":"Organization",name:siteName}},
 };

 return <main className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 lg:px-8 lg:pt-10">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd).replace(/</g,"\\u003c")}}/>
  <Link href="/catalogue" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink"><ArrowLeft size={16} aria-hidden="true"/>Catalogue</Link>

  <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:gap-14">
   {/* Le tissu, avec sa lisière imprimée au nom de la marque */}
   <div className="relative flex overflow-hidden rounded-[3px] bg-stall">
    <Selvage vertical items={[p.brand, p.reference]} className="relative z-10 shrink-0"/>
    <div className="relative aspect-[4/5] flex-1 lg:aspect-auto lg:min-h-[640px]">
     <ProductImage image={p.image} alt={`Pagne ${p.name}, ${p.brand}, ${p.type}`} sizes="(min-width:1024px) 55vw, 100vw" priority/>
     {!p.available&&<span className="absolute inset-0 z-10 grid place-items-center bg-white/35"><span className="sold-stamp text-3xl">Vendu</span></span>}
    </div>
   </div>

   <div className="lg:pt-4">
    <p className="font-semibold text-muted">{p.brand}, {p.type.toLowerCase()}</p>
    <h1 className="wide mt-2 text-4xl font-[850] leading-[1.05] text-cloth sm:text-5xl">{p.name}</h1>
    <div className="mt-6 flex flex-wrap items-center gap-4">
     <span className="price-tag text-2xl">{formatPrice(p.price)}</span>
     <span className={`inline-flex items-center gap-2 font-semibold ${p.available?"text-wa":"text-stamp"}`}><span className={`size-2.5 rounded-full ${p.available?"bg-wa":"bg-stamp"}`}/>{p.available?"En stock":"Vendu, plus disponible"}</span>
    </div>
    {p.description&&<p className="mt-7 max-w-[60ch] text-lg leading-8 text-ink/85">{p.description}</p>}

    <dl className="mt-8 grid max-w-md grid-cols-[auto_1fr] gap-x-8 gap-y-2.5 border-y border-line py-5 text-[15px]">
     <dt className="text-muted">Référence</dt><dd className="font-semibold">{p.reference}</dd>
     <dt className="text-muted">Marque</dt><dd className="font-semibold">{p.brand}</dd>
     <dt className="text-muted">Tissu</dt><dd className="font-semibold">{p.type}</dd>
    </dl>

    {p.available
     ? <>
       <a target="_blank" rel="noreferrer" href={whatsappLink(msg)} className="mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-wa px-7 py-4 text-lg font-bold text-white transition-colors hover:bg-wa-dark sm:w-auto"><MessageCircle size={20} aria-hidden="true"/>Réserver sur WhatsApp</a>
       <p className="mt-3 max-w-md text-sm leading-6 text-muted">Le message est déjà rempli avec la référence et le prix. Nous vous répondons pour confirmer et organiser le retrait ou la livraison.</p>
      </>
     : <a target="_blank" rel="noreferrer" href={whatsappLink(`Bonjour, le pagne ${p.name} (${p.reference}) va-t-il revenir en stock ?`)} className="mt-8 inline-flex items-center gap-2.5 rounded-full border-2 border-cloth px-6 py-3.5 font-bold text-cloth transition-colors hover:bg-cloth hover:text-white"><MessageCircle size={18} aria-hidden="true"/>Demander s&apos;il revient en stock</a>}
   </div>
  </div>

  {others.length>0&&<section className="mt-20">
   <h2 className="wide text-2xl font-[850] text-cloth sm:text-3xl">Autres pagnes en {family(p.type).toLowerCase()}</h2>
   <div className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{others.map(o=><ProductCard key={o.slug} product={o}/>)}</div>
  </section>}
 </main>
}
