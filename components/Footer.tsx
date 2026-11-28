import Link from "next/link";
import { whatsappLink, whatsappNumber } from "@/data/products";
import { siteName } from "@/lib/site";
import Selvage from "./Selvage";

// +229 01 97 08 17 50
const displayNumber = `+${whatsappNumber.slice(0,3)} ${whatsappNumber.slice(3).replace(/(\d{2})(?=\d)/g,"$1 ")}`;

export default function Footer(){
 return <footer className="mt-24 bg-cloth-deep text-white">
  <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
   <div>
    <p className="wide text-2xl font-[850]">{siteName}</p>
    <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">Des pagnes vendus en boutique au Bénin. Les modèles affichés ici sont ceux que nous avons réellement en stock.</p>
   </div>
   <nav aria-label="Pied de page" className="flex flex-col gap-2.5 text-sm">
    <p className="mb-1 font-bold">Le site</p>
    <Link href="/" className="text-white/75 hover:text-white">Accueil</Link>
    <Link href="/catalogue" className="text-white/75 hover:text-white">Catalogue</Link>
    <Link href="/#comment-commander" className="text-white/75 hover:text-white">Comment commander</Link>
   </nav>
   <div className="flex flex-col gap-2.5 text-sm">
    <p className="mb-1 font-bold">Nous écrire</p>
    <a href={whatsappLink()} target="_blank" rel="noreferrer" className="text-white/75 hover:text-white">WhatsApp : {displayNumber}</a>
    <p className="text-white/50">© {new Date().getFullYear()} {siteName}</p>
   </div>
  </div>
  <Selvage items={[siteName,"Pagnes vérifiés en boutique"]} className="!bg-cloth"/>
 </footer>
}
