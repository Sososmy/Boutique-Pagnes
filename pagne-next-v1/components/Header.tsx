"use client";
import Link from "next/link";
import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { whatsappNumber } from "@/data/products";

export default function Header(){
 const [open,setOpen]=useState(false); const close=()=>setOpen(false);
 return <><div className="bg-[#17120e] px-3 py-2 text-center text-[9px] font-bold uppercase tracking-[.14em] text-[#f5eadc] sm:text-[11px] sm:tracking-[.2em]">Livraison disponible • Commande rapide sur WhatsApp</div>
 <header className="sticky top-0 z-50 border-b border-black/5 bg-[#f8f3ec]/94 shadow-[0_8px_30px_rgba(40,25,15,.04)] backdrop-blur-xl">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-5 lg:px-8">
   <Link href="/" onClick={close} aria-label="Accueil" className="group flex items-center gap-2.5"><span className="brand-mark grid size-10 place-items-center rounded-2xl bg-[#8b4a31] text-white shadow-[0_8px_20px_rgba(139,74,49,.22)] sm:size-11"><span className="size-4 rotate-45 rounded-[3px] border-2 border-white/90"/></span><div className="leading-none"><span className="block text-[11px] font-extrabold uppercase tracking-[.2em] text-[#33251d] sm:text-xs">Boutique de pagnes</span><span className="mt-1.5 block text-[7px] font-bold uppercase tracking-[.25em] text-[#8b7568] sm:text-[8px]">Sélection premium · Bénin</span></div></Link>
   <nav className="hidden items-center gap-8 text-[13px] font-semibold md:flex"><Link className="nav-link" href="/">Accueil</Link><Link className="nav-link" href="/catalogue">Catalogue</Link><Link className="nav-link" href="/#boutique">La boutique</Link></nav>
   <div className="flex items-center gap-2"><a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer" aria-label="Commander sur WhatsApp" className="whatsapp-cta inline-flex items-center gap-2 rounded-full bg-[#20a95a] px-3.5 py-3 text-xs font-extrabold text-white shadow-[0_10px_28px_rgba(32,169,90,.3)] transition hover:-translate-y-0.5 hover:bg-[#168a48] sm:px-5 sm:text-sm"><MessageCircle size={18} fill="currentColor"/><span className="hidden sm:inline">Commander</span></a><button onClick={()=>setOpen(v=>!v)} className="grid size-11 place-items-center rounded-full border border-black/10 bg-white/70 text-[#271b15] md:hidden" aria-label={open?"Fermer le menu":"Ouvrir le menu"} aria-expanded={open}>{open?<X size={20}/>:<Menu size={20}/>}</button></div>
  </div>
  <div className={`mobile-menu md:hidden ${open?"is-open":""}`}><nav className="flex flex-col px-4 pb-4 pt-1 text-sm font-bold"><Link onClick={close} href="/">Accueil <span>→</span></Link><Link onClick={close} href="/catalogue">Catalogue <span>→</span></Link><Link onClick={close} href="/#boutique">La boutique <span>→</span></Link></nav></div>
 </header></>;
}
