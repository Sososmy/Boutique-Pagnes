import Link from "next/link";
import ProductForm from "@/components/admin/ProductForm";
import { requireAdmin } from "@/lib/supabase/auth";

export default async function NewProductPage(){
 await requireAdmin();
 return <main className="mx-auto max-w-2xl px-5 py-16">
  <Link href="/admin/produits" className="text-sm font-bold text-neutral-500">← Retour aux produits</Link>
  <p className="mt-6 text-sm font-semibold text-muted">Administration</p>
  <h1 className="mt-2 wide text-4xl font-[850] text-cloth">Ajouter un pagne</h1>
  <ProductForm/>
 </main>
}
