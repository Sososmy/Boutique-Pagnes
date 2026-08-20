import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Product, formatPrice } from "@/data/products";

function imageStyle(image:string){
 return image.startsWith("http")
  ? {backgroundImage:`url(${image})`,backgroundSize:"cover",backgroundPosition:"center"}
  : {background:image};
}

export default function ProductCard({product}:{product:Product}){
 return <article className="group">
  <Link href={`/produit/${product.slug}`} className="block">
   <div className="product-image relative aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-[#e8dfd4] shadow-[0_12px_35px_rgba(46,28,18,.08)] transition duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_22px_60px_rgba(46,28,18,.14)]" style={imageStyle(product.image)}>
    <div className="absolute left-4 top-4 z-10"><span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold backdrop-blur-md ${product.available?'border-white/40 bg-white/85 text-[#236646]':'border-white/20 bg-[#17120e]/85 text-white'}`}><span className={`size-1.5 rounded-full ${product.available?'bg-emerald-500':'bg-neutral-400'}`}/>{product.available?'Disponible':'Épuisé'}</span></div>
    <span className="absolute bottom-4 right-4 z-10 grid size-10 translate-y-2 place-items-center rounded-full bg-white text-[#17120e] opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight size={17}/></span>
   </div>
   <div className="px-1 pt-4">
    <p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#9b4d2c]">{product.brand} · {product.reference}</p>
    <h3 className="display-font mt-1.5 text-[1.35rem] font-semibold tracking-[-.025em]">{product.name}</h3>
    <p className="mt-1 text-xs text-[#81766d]">{product.type}</p>
    <div className="mt-4 flex items-center justify-between border-t border-black/8 pt-3"><strong className="text-sm font-black text-[#251912]">{formatPrice(product.price)}</strong><span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[.08em] text-[#7f3e28]">Voir le modèle <ArrowRight size={14}/></span></div>
   </div>
  </Link>
 </article>
}
