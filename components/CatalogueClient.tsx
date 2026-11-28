"use client";
import { useMemo, useState } from "react";
import type { Product } from "@/data/products";
import ProductCard from "./ProductCard";
import { Search, X } from "lucide-react";

// "Wax hollandais" -> "Wax" : regroupe les variantes d'un même type.
const family = (type: string) => type.trim().split(/\s+/)[0] || type;
const same = (a: string, b: string) => a.localeCompare(b, "fr", { sensitivity: "base" }) === 0;

export default function CatalogueClient({products,initialType="",initialBrand=""}:{products:Product[];initialType?:string;initialBrand?:string}){
 const brands=useMemo(()=>Array.from(new Set(products.map(p=>p.brand))),[products]);
 const types=useMemo(()=>Array.from(new Set(products.map(p=>family(p.type)))),[products]);

 const [q,setQ]=useState("");
 const [type,setType]=useState(()=>types.find(t=>same(t,initialType))??"Tous");
 const [brand,setBrand]=useState(()=>brands.find(b=>same(b,initialBrand))??"Toutes");
 const [onlyAvailable,setOnlyAvailable]=useState(false);

 const filtered=useMemo(()=>{
  const query=q.trim().toLowerCase();
  return products.filter(p=>
   `${p.name} ${p.brand} ${p.type} ${p.reference}`.toLowerCase().includes(query) &&
   (type==="Tous"||same(family(p.type),type)) &&
   (brand==="Toutes"||p.brand===brand) &&
   (!onlyAvailable||p.available)
  );
 },[q,type,brand,onlyAvailable,products]);

 const active=q||type!=="Tous"||brand!=="Toutes"||onlyAvailable;
 function reset(){setQ("");setType("Tous");setBrand("Toutes");setOnlyAvailable(false)}
 const chip=(on:boolean)=>`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${on?"border-cloth bg-cloth text-white":"border-line hover:border-cloth"}`;

 return <>
  <div className="flex flex-col gap-4 border-y border-line py-5">
   <div className="flex flex-col gap-3 md:flex-row md:items-center">
    <label className="flex flex-1 items-center gap-3 rounded-full border border-line px-4 focus-within:border-cloth">
     <Search size={18} className="text-muted" aria-hidden="true"/>
     <input value={q} onChange={e=>setQ(e.target.value)} className="w-full bg-transparent py-3 outline-none" placeholder="Nom, marque ou référence (ex. PG-002)" aria-label="Rechercher un pagne"/>
    </label>
    <select value={brand} onChange={e=>setBrand(e.target.value)} className="rounded-full border border-line bg-white px-4 py-3 outline-none focus:border-cloth md:w-56" aria-label="Filtrer par marque">
     <option value="Toutes">Toutes les marques</option>{brands.map(b=><option key={b} value={b}>{b}</option>)}
    </select>
   </div>
   <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrer par tissu">
    <button onClick={()=>setType("Tous")} aria-pressed={type==="Tous"} className={chip(type==="Tous")}>Tous les tissus</button>
    {types.map(t=><button key={t} onClick={()=>setType(t)} aria-pressed={type===t} className={chip(type===t)}>{t}</button>)}
    <label className="ml-auto inline-flex cursor-pointer items-center gap-2 text-sm font-semibold">
     <input type="checkbox" checked={onlyAvailable} onChange={e=>setOnlyAvailable(e.target.checked)} className="size-4 accent-[var(--color-cloth)]"/>
     Seulement les modèles disponibles
    </label>
   </div>
  </div>

  <div className="my-6 flex items-center justify-between gap-4">
   <p className="text-muted" aria-live="polite"><b className="text-ink">{filtered.length}</b> modèle{filtered.length>1?"s":""}</p>
   {active&&<button onClick={reset} className="inline-flex items-center gap-1.5 text-sm font-semibold underline decoration-tag decoration-2 underline-offset-4"><X size={15} aria-hidden="true"/>Effacer les filtres</button>}
  </div>

  {filtered.length
   ? <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((p,i)=><ProductCard key={p.slug} product={p} priority={i<3}/>)}</div>
   : <div className="border border-dashed border-line px-6 py-16 text-center">
      <p className="text-xl font-bold">{products.length?"Aucun pagne ne correspond à ces filtres":"Le catalogue est en cours de mise à jour"}</p>
      <p className="mt-2 text-muted">{products.length?"Essayez une autre recherche, ou demandez-nous sur WhatsApp : certains modèles ne sont pas encore en ligne.":"Écrivez-nous sur WhatsApp pour connaître les modèles disponibles."}</p>
      {products.length>0&&<button onClick={reset} className="mt-5 rounded-full bg-cloth px-5 py-2.5 text-sm font-bold text-white">Effacer les filtres</button>}
     </div>}
 </>
}
