import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import ProductImage from "@/components/ProductImage";
import Selvage from "@/components/Selvage";
import { formatPrice, whatsappLink, type Product } from "@/data/products";
import { getProducts } from "@/lib/products";
import { MessageCircle } from "lucide-react";

const family = (type: string) => type.trim().split(/\s+/)[0] || type;

function countBy(products: Product[], key: (p: Product) => string) {
 const m = new Map<string, number>();
 products.forEach(p => m.set(key(p), (m.get(key(p)) ?? 0) + 1));
 return [...m.entries()].sort((a, b) => b[1] - a[1]);
}

const steps = [
 { title: "Choisissez un modèle", text: "Parcourez le catalogue. Chaque pagne affiche son prix et indique s'il est encore en stock." },
 { title: "Envoyez la référence", text: "Le bouton WhatsApp de la fiche prépare le message avec la référence, le nom et le prix." },
 { title: "Récupérez votre pagne", text: "Passez en boutique ou demandez la livraison. Nous confirmons la disponibilité avant." },
];

export default async function Home(){
 const products = await getProducts();
 const available = products.filter(p => p.available);
 const shelf = (available.length ? available : products).slice(0, 5);
 const types = countBy(products, p => family(p.type));
 const brands = countBy(products, p => p.brand);

 return <main>
  {/* Accueil : le texte d'un côté, l'étal de tissus de l'autre */}
  <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-end lg:gap-14 lg:px-8 lg:pb-24 lg:pt-16">
   <div className="max-w-xl">
    <h1 className="wide text-balance text-[2.2rem] font-[850] leading-[1.04] text-cloth sm:text-5xl lg:text-[3.25rem]">Choisissez votre pagne ici, réservez-le sur WhatsApp.</h1>
    <p className="mt-6 max-w-md text-lg leading-8 text-muted">Les modèles en stock dans notre boutique, avec leur prix. Envoyez la référence, nous le mettons de côté pour vous.</p>
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
     <Link href="/catalogue" className="inline-flex items-center justify-center rounded-full bg-cloth px-6 py-3.5 font-bold text-white transition-colors hover:bg-cloth-deep">Voir les {products.length} modèles</Link>
     <a href={whatsappLink("Bonjour, je voudrais des informations sur vos pagnes.")} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-wa px-6 py-3 font-bold text-wa transition-colors hover:bg-wa hover:text-white"><MessageCircle size={18} aria-hidden="true"/>Écrire sur WhatsApp</a>
    </div>
    {products.length>0&&<p className="mt-6 text-sm text-muted"><span className="mr-2 inline-block size-2 rounded-full bg-wa align-middle"/>{available.length} modèle{available.length>1?"s":""} disponible{available.length>1?"s":""} en ce moment</p>}
   </div>

   {shelf.length>0&&<div className="bolts -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 lg:gap-2.5">
    {shelf.map((p,i)=><Link key={p.slug} href={`/produit/${p.slug}`} className="group relative w-[42%] shrink-0 snap-start sm:w-auto sm:flex-1">
     <div className={`relative overflow-hidden rounded-[3px] bg-stall ${i%2?"h-[300px] lg:h-[440px]":"h-[340px] lg:h-[500px]"}`}>
      <ProductImage image={p.image} alt={`Pagne ${p.name}`} sizes="(min-width:1024px) 12vw, 42vw" priority={i<3}/>
      <span className="absolute inset-y-0 left-0 z-10 w-1.5 bg-black/15"/>
     </div>
     <span className="price-tag mt-2.5 text-[13px]">{formatPrice(p.price)}</span>
     <span className="mt-1.5 block truncate text-sm font-semibold group-hover:underline">{p.name}</span>
    </Link>)}
   </div>}
  </section>

  {/* Comment commander : c'est une vraie suite d'étapes, d'où la numérotation */}
  <section id="comment-commander" className="scroll-mt-28 border-y border-line bg-stall">
   <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
    <h2 className="wide text-3xl font-[850] text-cloth sm:text-4xl">Comment commander</h2>
    <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
     {steps.map((s,i)=><li key={s.title} className="border-t-[3px] border-cloth pt-5">
      <span className="wide block text-5xl font-[900] leading-none text-tag [-webkit-text-stroke:1.5px_var(--color-cloth)]">{i+1}</span>
      <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
      <p className="mt-2 max-w-sm leading-7 text-muted">{s.text}</p>
     </li>)}
    </ol>
   </div>
  </section>

  {/* Derniers arrivages */}
  <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
   <div className="flex flex-wrap items-end justify-between gap-4">
    <h2 className="wide text-3xl font-[850] text-cloth sm:text-4xl">Derniers arrivages</h2>
    <Link href="/catalogue" className="font-bold underline decoration-tag decoration-2 underline-offset-4">Tout le catalogue</Link>
   </div>
   {products.length
    ? <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{products.slice(0,6).map(p=><ProductCard key={p.slug} product={p}/>)}</div>
    : <p className="mt-8 max-w-lg text-muted">Le catalogue est en cours de mise à jour. Écrivez-nous sur WhatsApp pour connaître les modèles disponibles.</p>}
  </section>

  {/* Par tissu ou par marque */}
  {products.length>0&&<section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
   <h2 className="wide text-2xl font-[850] text-cloth sm:text-3xl">Chercher par tissu ou par marque</h2>
   <div className="mt-6 grid gap-6 md:grid-cols-2">
    {[{label:"Tissu",param:"type",list:types},{label:"Marque",param:"marque",list:brands}].map(g=><div key={g.label}>
     <h3 className="text-sm font-bold text-muted">{g.label}</h3>
     <ul className="mt-3 flex flex-wrap gap-2">{g.list.map(([name,n])=><li key={name}><Link href={`/catalogue?${g.param}=${encodeURIComponent(name)}`} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 font-semibold transition-colors hover:border-cloth hover:bg-cloth hover:text-white">{name}<span className="text-sm font-normal opacity-60">{n}</span></Link></li>)}</ul>
    </div>)}
   </div>
  </section>}

  {/* La boutique */}
  <section id="boutique" className="mx-auto mt-20 max-w-7xl scroll-mt-28 px-4 sm:px-6 lg:mt-28 lg:px-8">
   <div className="grid overflow-hidden rounded-[3px] bg-cloth text-white md:grid-cols-[1.3fr_1fr]">
    <div className="p-8 sm:p-12 lg:p-16">
     <h2 className="wide text-3xl font-[850] leading-tight sm:text-4xl">Voir le tissu en vrai avant d&apos;acheter</h2>
     <p className="mt-5 max-w-md leading-7 text-white/80">Les couleurs d&apos;un écran ne remplacent pas le toucher. Écrivez-nous pour l&apos;adresse de la boutique et les horaires, ou pour recevoir d&apos;autres photos d&apos;un modèle.</p>
     <a href={whatsappLink("Bonjour, quelle est l'adresse de la boutique et vos horaires ?")} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-tag px-6 py-3.5 font-bold text-ink transition-colors hover:bg-white"><MessageCircle size={18} aria-hidden="true"/>Demander l&apos;adresse</a>
    </div>
    {products[0]&&<div className="relative hidden min-h-[320px] md:block">
     <ProductImage image={products[0].image} alt="" sizes="40vw"/>
     <Selvage vertical items={[products[0].brand, products[0].reference]} className="absolute inset-y-0 left-0 z-10"/>
    </div>}
   </div>
  </section>
 </main>
}
