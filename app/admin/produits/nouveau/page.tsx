import Link from "next/link";
import ProductForm from "@/components/admin/ProductForm";
import { requireAdmin } from "@/lib/supabase/auth";

export default async function NewProductPage(){
 await requireAdmin();
 return <main className="mx-auto max-w-2xl px-5 py-16">
  <Link href="/admin/produits" className="text-sm font-bold text-neutral-500">← Retour aux produits</Link>
  <p className="mt-6 text-sm font-bold uppercase tracking-[.2em] text-amber-800">Administration</p>
  <h1 className="mt-2 text-4xl font-black">Ajouter un pagne</h1>
  <ProductForm/>
 </main>
}
