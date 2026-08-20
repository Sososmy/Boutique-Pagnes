import { products as demoProducts, type Product } from "@/data/products";
import { hasSupabaseConfig } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export async function getProducts(): Promise<Product[]> {
  if (!hasSupabaseConfig) return demoProducts;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("id,slug,reference,name,brand,type,price,available,description,image")
    .order("created_at", { ascending: false });
  if (error || !data) return demoProducts;
  return data as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  if (!hasSupabaseConfig) return demoProducts.find((p) => p.slug === slug);
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("id,slug,reference,name,brand,type,price,available,description,image")
    .eq("slug", slug)
    .maybeSingle();
  return (data as Product | null) ?? undefined;
}
