import Link from "next/link";
import { notFound } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import { requireAdmin } from "@/lib/supabase/auth";
import { getProductById } from "@/lib/products";

export default async function EditProductPage({params}:{params:Promise<{id:string}>}){
 await requireAdmin();
 const {id}=await params;
 const product=await getProductById(Number(id));
 if(!product) notFound();
 return <main className="mx-auto max-w-2xl px-5 py-16">
  <Link href="/admin/produits" className="text-sm font-bold text-neutral-500">← Retour aux produits</Link>
  <p className="mt-6 text-sm font-bold uppercase tracking-[.2em] text-amber-800">Administration</p>
  <h1 className="mt-2 text-4xl font-black">Modifier « {product.name} »</h1>
  <p className="mt-2 text-sm text-neutral-500">Le lien du produit (/produit/{product.slug}) reste le même après modification.</p>
  <ProductForm product={product}/>
 </main>
}
