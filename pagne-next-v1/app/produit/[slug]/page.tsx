import { notFound } from "next/navigation";
import Link from "next/link";
import { formatPrice, whatsappNumber } from "@/data/products";
import { getProductBySlug } from "@/lib/products";
import { ArrowLeft, Check, MessageCircle, ShieldCheck } from "lucide-react";

function imageStyle(image:string){return image.startsWith("http")?{backgroundImage:`url(${image})`,backgroundSize:"cover",backgroundPosition:"center"}:{background:image}}

export default async function ProductPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const p=await getProductBySlug(slug); if(!p) notFound();
 const msg=encodeURIComponent(`Bonjour 👋\n\nJe suis intéressé(e) par ce pagne :\nRéférence : ${p.reference}\nNom : ${p.name}\nPrix : ${formatPrice(p.price)}\n\nEst-il toujours disponible ?`);
 return <main className="mx-auto max-w-7xl px-5 py-9 lg:px-8 lg:py-14">
  <Link href="/catalogue" className="inline-flex items-center gap-2 text-xs font-bold text-[#776b61] transition hover:text-[#17120e]"><ArrowLeft size={15}/> Retour au catalogue</Link>
  <div className="mt-7 grid gap-10 lg:grid-cols-[1.06fr_.94fr] lg:gap-16">
   <div className="grain relative min-h-[520px] overflow-hidden rounded-[2rem] shadow-[0_25px_80px_rgba(48,29,18,.12)] lg:min-h-[690px]" style={imageStyle(p.image)}><div className="absolute left-5 top-5 z-10"><span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold backdrop-blur-md ${p.available?'border-white/40 bg-white/85 text-[#236646]':'border-white/20 bg-[#17120e]/85 text-white'}`}><span className={`size-1.5 rounded-full ${p.available?'bg-emerald-500':'bg-neutral-400'}`}/>{p.available?'Disponible':'Épuisé'}</span></div></div>
   <div className="flex flex-col justify-center lg:py-10"><p className="text-[10px] font-bold uppercase tracking-[.26em] text-[#9b4d2c]">{p.brand} · {p.reference}</p><h1 className="display-font mt-4 text-5xl font-bold leading-[.96] tracking-[-.05em] sm:text-6xl">{p.name}</h1><p className="mt-5 text-sm text-[#81746b]">{p.type}</p><p className="display-font mt-6 text-3xl font-bold text-[#6e311f]">{formatPrice(p.price)}</p><div className="my-8 h-px bg-black/10"/><p className="max-w-xl text-sm leading-7 text-[#6e645c]">{p.description}</p><div className="mt-7 space-y-3 text-sm"><p className="flex items-center gap-3"><span className="grid size-7 place-items-center rounded-full bg-[#e7efe9] text-[#236646]"><Check size={14}/></span>Référence communiquée automatiquement sur WhatsApp</p><p className="flex items-center gap-3"><span className="grid size-7 place-items-center rounded-full bg-[#f0e6dd] text-[#8b4a31]"><ShieldCheck size={14}/></span>Produit proposé par notre boutique physique</p></div>{p.available?<a target="_blank" rel="noreferrer" href={`https://wa.me/${whatsappNumber}?text=${msg}`} className="mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1d6b47] px-6 py-4 text-sm font-bold text-white shadow-[0_12px_30px_rgba(29,107,71,.18)] transition hover:-translate-y-0.5 hover:bg-[#185b3d] sm:w-fit"><MessageCircle size={19}/> Commander sur WhatsApp</a>:<p className="mt-9 rounded-2xl bg-black/5 p-4 text-sm font-bold text-[#756b63]">Ce modèle est actuellement épuisé.</p>}</div>
  </div>
 </main>
}
