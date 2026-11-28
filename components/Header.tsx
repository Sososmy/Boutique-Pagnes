"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { whatsappLink } from "@/data/products";
import { siteName } from "@/lib/site";
import Selvage from "./Selvage";

const links = [
 { href: "/catalogue", label: "Catalogue" },
 { href: "/#comment-commander", label: "Comment commander" },
 { href: "/#boutique", label: "La boutique" },
];

export default function Header(){
 const [open,setOpen]=useState(false);
 const pathname=usePathname();
 const close=()=>setOpen(false);
 return <header className="sticky top-0 z-50 bg-white">
  <Selvage items={[siteName,"Wax, bazin et pagnes de marque","Réservation sur WhatsApp"]}/>
  <div className="border-b border-line">
   <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
    <Link href="/" onClick={close} className="wide text-lg font-[850] leading-none text-cloth sm:text-xl">{siteName}</Link>
    <nav aria-label="Navigation principale" className="hidden items-center gap-7 text-[15px] font-medium md:flex">
     {links.map(l=><Link key={l.href} href={l.href} aria-current={pathname===l.href?"page":undefined} className="underline-offset-8 decoration-2 decoration-tag hover:underline aria-[current=page]:underline">{l.label}</Link>)}
    </nav>
    <div className="flex items-center gap-2">
     <a href={whatsappLink("Bonjour, je voudrais des informations sur vos pagnes.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-wa px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-wa-dark">
      <MessageCircle size={17} aria-hidden="true"/><span className="hidden sm:inline">WhatsApp</span><span className="sr-only sm:hidden">Écrire sur WhatsApp</span>
     </a>
     <button onClick={()=>setOpen(v=>!v)} className="grid size-10 place-items-center rounded-full border border-line md:hidden" aria-label={open?"Fermer le menu":"Ouvrir le menu"} aria-expanded={open}>{open?<X size={19}/>:<Menu size={19}/>}</button>
    </div>
   </div>
   <div className={`mobile-menu md:hidden ${open?"is-open":""}`}>
    <nav aria-label="Navigation mobile" className="flex flex-col px-4 text-base font-semibold">
     {links.map(l=><Link key={l.href} onClick={close} href={l.href} className="border-t border-line py-3.5">{l.label}</Link>)}
    </nav>
   </div>
  </div>
 </header>;
}
