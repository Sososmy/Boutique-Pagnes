import { products as demoProducts, type Product } from "@/data/products";
import { hasSupabaseConfig } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

const COLUMNS = "id,slug,reference,name,brand,type,price,available,description,image";

// Les produits de démo ne servent que si Supabase n'est pas configuré.
// En production, une erreur ne doit jamais afficher de faux pagnes.
export async function getProducts(): Promise<Product[]> {
  if (!hasSupabaseConfig) return demoProducts;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(COLUMNS)
    .order("created_at", { ascending: false });
  if (error) {
    console.error("Erreur Supabase (getProducts) :", error.message);
    return [];
  }
  return (data ?? []) as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  if (!hasSupabaseConfig) return demoProducts.find((p) => p.slug === slug);
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(COLUMNS)
    .eq("slug", slug)
    .maybeSingle();
  if (error) console.error("Erreur Supabase (getProductBySlug) :", error.message);
  return (data as Product | null) ?? undefined;
}

export async function getProductById(id: number): Promise<Product | undefined> {
  if (!Number.isInteger(id) || id <= 0 || !hasSupabaseConfig) return undefined;
  const supabase = await createClient();
  const { data, error } = await supabase.from("products").select(COLUMNS).eq("id", id).maybeSingle();
  if (error) console.error("Erreur Supabase (getProductById) :", error.message);
  return (data as Product | null) ?? undefined;
}
