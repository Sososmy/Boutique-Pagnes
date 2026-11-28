import Link from "next/link";
import { Product, formatPrice } from "@/data/products";
import ProductImage from "./ProductImage";

// Un pagne sur l'étal : le tissu en grand, l'étiquette de prix accrochée dessus.
export default function ProductCard({product,priority=false}:{product:Product;priority?:boolean}){
 return <article className="group">
  <Link href={`/produit/${product.slug}`} className="block">
   <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-stall">
    <ProductImage image={product.image} alt={`Pagne ${product.name}, ${product.brand}`} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" priority={priority}/>
    {product.available
     ? <span className="price-tag absolute right-3 top-3 z-10 text-[15px]">{formatPrice(product.price)}</span>
     : <span className="absolute inset-0 z-10 grid place-items-center bg-white/35"><span className="sold-stamp text-lg">Vendu</span></span>}
   </div>
   <h3 className="mt-3.5 text-[17px] font-bold leading-snug decoration-tag decoration-2 underline-offset-4 group-hover:underline">{product.name}</h3>
   <p className="mt-0.5 text-sm text-muted">{product.brand}, {product.type.toLowerCase()}</p>
   <p className="mt-1 text-xs text-muted">Réf. {product.reference}{!product.available&&<>, {formatPrice(product.price)}</>}</p>
  </Link>
 </article>
}
