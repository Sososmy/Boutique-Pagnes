import Link from "next/link";
import { getProducts } from "@/lib/products";
import { formatPrice } from "@/data/products";
import { hasSupabaseConfig } from "@/lib/supabase/config";
import { requireAdmin } from "@/lib/supabase/auth";
import DeleteProductButton from "@/components/admin/DeleteProductButton";
import ProductQuickActions from "@/components/admin/ProductQuickActions";
import LogoutButton from "@/components/admin/LogoutButton";
import { Pencil } from "lucide-react";

export default async function AdminProductsPage(){
 await requireAdmin();
 const products=await getProducts();
 return <main className="mx-auto max-w-6xl px-5 py-16">
  <div className="flex flex-wrap items-end justify-between gap-4">
   <div><p className="text-sm font-semibold text-muted">Administration</p><h1 className="mt-2 wide text-4xl font-[850] text-cloth">Produits <span className="text-xl font-bold text-neutral-400">({products.length})</span></h1></div>
   <div className="flex flex-wrap items-center gap-2"><Link href="/" target="_blank" className="rounded-full border border-neutral-300 px-4 py-3 text-sm font-bold hover:bg-neutral-50">Voir le site ↗</Link>{hasSupabaseConfig&&<LogoutButton/>}<Link href="/admin/produits/nouveau" className="rounded-full bg-cloth px-5 py-3 text-sm font-bold text-white">+ Ajouter un pagne</Link></div>
  </div>
  {!hasSupabaseConfig && <p className="mt-6 rounded-[3px] bg-tag/20 p-4 text-sm">Mode démo : connecte Supabase pour activer les modifications réelles.</p>}
  <div className="mt-8 overflow-hidden rounded-[3px] border border-line bg-white">
   <div className="divide-y divide-line">{products.map(p=><div key={p.slug} className="grid gap-4 p-5 lg:grid-cols-[1fr_auto] lg:items-center">
    <div><b>{p.name}</b><p className="text-sm text-neutral-500">Réf. {p.reference}, {p.brand}, {p.type.toLowerCase()}</p></div>
    <div className="flex flex-col items-start gap-3 lg:items-end"><div className="flex items-center gap-3"><b>{formatPrice(p.price)}</b><span className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${p.available?"bg-green-100 text-green-800":"bg-neutral-200 text-neutral-600"}`}>{p.available?"Disponible":"Épuisé"}</span></div>
    {p.id ? <div className="flex flex-wrap gap-2"><Link href={`/admin/produits/${p.id}/modifier`} className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-3 py-2 text-xs font-bold hover:bg-neutral-50"><Pencil size={14}/> Modifier</Link><ProductQuickActions product={p}/><DeleteProductButton id={p.id} name={p.name} image={p.image}/></div> : <span className="text-xs text-neutral-400">Actions disponibles après connexion à Supabase</span>}</div>
   </div>)}</div>
  </div>
 </main>
}
