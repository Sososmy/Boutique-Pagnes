"use client";
import { useMemo, useState } from "react";
import type { Product } from "@/data/products";
import ProductCard from "./ProductCard";
import { Search, SlidersHorizontal, X } from "lucide-react";

export default function CatalogueClient({products}:{products:Product[]}){
 const [q,setQ]=useState(""); const [brand,setBrand]=useState("Toutes"); const [availability,setAvailability]=useState("Tous");
 const brands=["Toutes",...Array.from(new Set(products.map(p=>p.brand)))];
 const filtered=useMemo(()=>products.filter(p=>`${p.name} ${p.brand} ${p.type} ${p.reference}`.toLowerCase().includes(q.toLowerCase()) && (brand==="Toutes"||p.brand===brand) && (availability==="Tous"||(availability==="Disponible"?p.available:!p.available))),[q,brand,availability,products]);
 const active=q||brand!=="Toutes"||availability!=="Tous";
 function reset(){setQ("");setBrand("Toutes");setAvailability("Tous")}
 return <>
  <div className="catalogue-tools soft-card grid gap-3 rounded-[1.5rem] p-3 md:grid-cols-[1fr_210px_170px_auto] md:items-center">
   <label className="flex items-center gap-3 rounded-[1.2rem] border border-black/10 bg-white px-4 transition focus-within:border-[#9b4d2c]/50 focus-within:ring-4 focus-within:ring-[#9b4d2c]/5"><Search size={17} className="text-[#8a7f76]"/><input value={q} onChange={e=>setQ(e.target.value)} className="w-full bg-transparent py-3.5 text-sm outline-none" placeholder="Nom, marque ou référence..."/></label>
   <select value={brand} onChange={e=>setBrand(e.target.value)} className="rounded-[1.2rem] border border-black/10 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#9b4d2c]/50"><option disabled>Marque</option>{brands.map(b=><option key={b}>{b}</option>)}</select>
   <select value={availability} onChange={e=>setAvailability(e.target.value)} className="rounded-[1.2rem] border border-black/10 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#9b4d2c]/50"><option>Tous</option><option>Disponible</option><option>Épuisé</option></select>
   {active?<button onClick={reset} className="inline-flex items-center justify-center gap-2 rounded-[1.1rem] px-3 py-3 text-xs font-bold text-[#8d4a31] transition hover:bg-[#f3e4da]"><X size={15}/> Effacer</button>:<span className="hidden px-3 text-[#8a7f76] md:block"><SlidersHorizontal size={18}/></span>}
  </div>
  <div className="my-7 flex items-center justify-between"><p className="text-sm text-[#756960]"><b className="text-[#17120e]">{filtered.length}</b> modèle{filtered.length>1?'s':''} dans la sélection</p><p className="hidden text-xs text-[#94887f] sm:block">Sélectionnez un pagne pour voir tous les détails</p></div>
  {filtered.length?<div className="grid gap-x-5 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(p=><ProductCard key={p.slug} product={p}/>)}</div>:<div className="rounded-[2rem] border border-dashed border-black/15 bg-white/45 px-6 py-20 text-center"><p className="display-font text-2xl font-bold">Aucun pagne trouvé</p><p className="mt-2 text-sm text-[#7b7067]">Essayez une autre recherche ou réinitialisez les filtres.</p><button onClick={reset} className="mt-5 rounded-full bg-[#17120e] px-5 py-2.5 text-xs font-bold text-white">Réinitialiser</button></div>}
 </>
}
