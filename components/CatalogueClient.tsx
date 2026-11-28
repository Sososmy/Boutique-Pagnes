"use client";
import { useMemo, useState } from "react";
import type { Product } from "@/data/products";
import ProductCard from "./ProductCard";
import { Search, SlidersHorizontal, X } from "lucide-react";

// "Wax hollandais" -> "Wax" : regroupe les variantes d'un même type.
const family = (type: string) => type.trim().split(/\s+/)[0] || type;
const same = (a: string, b: string) => a.localeCompare(b, "fr", { sensitivity: "base" }) === 0;

export default function CatalogueClient({products,initialType="",initialBrand=""}:{products:Product[];initialType?:string;initialBrand?:string}){
 const brands=useMemo(()=>Array.from(new Set(products.map(p=>p.brand))),[products]);
 const types=useMemo(()=>Array.from(new Set(products.map(p=>family(p.type)))),[products]);

 // Les liens de l'accueil (?type=Wax, ?marque=Vlisco) pré-remplissent les filtres.
 const [q,setQ]=useState("");
 const [type,setType]=useState(()=>types.find(t=>same(t,initialType))??"Tous");
 const [brand,setBrand]=useState(()=>brands.find(b=>same(b,initialBrand))??"Toutes");
 const [availability,setAvailability]=useState("Tous");

 const filtered=useMemo(()=>{
  const query=q.trim().toLowerCase();
  return products.filter(p=>
   `${p.name} ${p.brand} ${p.type} ${p.reference}`.toLowerCase().includes(query) &&
   (type==="Tous"||same(family(p.type),type)) &&
   (brand==="Toutes"||p.brand===brand) &&
   (availability==="Tous"||(availability==="Disponible"?p.available:!p.available))
  );
 },[q,type,brand,availability,products]);

 const active=q||type!=="Tous"||brand!=="Toutes"||availability!=="Tous";
 function reset(){setQ("");setType("Tous");setBrand("Toutes");setAvailability("Tous")}
 const selectClass="rounded-[1.2rem] border border-black/10 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#9b4d2c]/50";

 return <>
  <div className="catalogue-tools soft-card grid gap-3 rounded-[1.5rem] p-3 md:grid-cols-[1fr_160px_170px_150px_auto] md:items-center">
   <label className="flex items-center gap-3 rounded-[1.2rem] border border-black/10 bg-white px-4 transition focus-within:border-[#9b4d2c]/50 focus-within:ring-4 focus-within:ring-[#9b4d2c]/5"><Search size={17} className="text-[#8a7f76]"/><input value={q} onChange={e=>setQ(e.target.value)} className="w-full bg-transparent py-3.5 text-sm outline-none" placeholder="Nom, marque ou référence..." aria-label="Rechercher un pagne"/></label>
   <select value={type} onChange={e=>setType(e.target.value)} className={selectClass} aria-label="Filtrer par type"><option value="Tous">Tous les types</option>{types.map(t=><option key={t} value={t}>{t}</option>)}</select>
   <select value={brand} onChange={e=>setBrand(e.target.value)} className={selectClass} aria-label="Filtrer par marque"><option value="Toutes">Toutes les marques</option>{brands.map(b=><option key={b} value={b}>{b}</option>)}</select>
   <select value={availability} onChange={e=>setAvailability(e.target.value)} className={selectClass} aria-label="Filtrer par disponibilité"><option value="Tous">Tous</option><option>Disponible</option><option>Épuisé</option></select>
   {active?<button onClick={reset} className="inline-flex items-center justify-center gap-2 rounded-[1.1rem] px-3 py-3 text-xs font-bold text-[#8d4a31] transition hover:bg-[#f3e4da]"><X size={15}/> Effacer</button>:<span className="hidden px-3 text-[#8a7f76] md:block"><SlidersHorizontal size={18}/></span>}
  </div>
  <div className="my-7 flex items-center justify-between"><p className="text-sm text-[#756960]"><b className="text-[#17120e]">{filtered.length}</b> modèle{filtered.length>1?'s':''} dans la sélection</p><p className="hidden text-xs text-[#94887f] sm:block">Sélectionnez un pagne pour voir tous les détails</p></div>
  {filtered.length?<div className="grid gap-x-5 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(p=><ProductCard key={p.slug} product={p}/>)}</div>:<div className="rounded-[2rem] border border-dashed border-black/15 bg-white/45 px-6 py-20 text-center"><p className="display-font text-2xl font-bold">{products.length?"Aucun pagne trouvé":"Le catalogue est en cours de mise à jour"}</p><p className="mt-2 text-sm text-[#7b7067]">{products.length?"Essayez une autre recherche ou réinitialisez les filtres.":"Écrivez-nous sur WhatsApp pour connaître les modèles disponibles."}</p>{products.length>0&&<button onClick={reset} className="mt-5 rounded-full bg-[#17120e] px-5 py-2.5 text-xs font-bold text-white">Réinitialiser</button>}</div>}
 </>
}
