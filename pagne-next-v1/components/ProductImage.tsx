import Image from "next/image";

// Affiche la vraie photo du pagne (optimisée par next/image),
// ou le dégradé de couleurs pour les produits de démo.
export default function ProductImage({image,alt,sizes,priority=false}:{image:string;alt:string;sizes:string;priority?:boolean}){
 if(image.startsWith("http")){
  return <Image src={image} alt={alt} fill sizes={sizes} priority={priority} className="object-cover"/>;
 }
 return <div role="img" aria-label={alt} className="absolute inset-0" style={{background:image||"#e8dfd4"}}/>;
}
