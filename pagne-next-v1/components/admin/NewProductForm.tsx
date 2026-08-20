"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const slugify = (value:string) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");

export default function NewProductForm() {
  const router = useRouter();
  const [message,setMessage] = useState("");
  const [loading,setLoading] = useState(false);

  async function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault(); setLoading(true); setMessage("");
    const form = new FormData(e.currentTarget);
    try {
      const supabase = createClient();
      const name = String(form.get("name") || "").trim();
      const brand = String(form.get("brand") || "").trim();
      const type = String(form.get("type") || "").trim();
      const price = Number(form.get("price"));
      const description = String(form.get("description") || "").trim();
      const typedReference = String(form.get("reference") || "").trim();
      const reference = typedReference || `PG-${Date.now().toString().slice(-6)}`;
      const file = form.get("image") as File;

      if (!name || !brand || !type || !Number.isFinite(price) || price <= 0) {
        throw new Error("Remplis le nom, la marque, le type et un prix supérieur à 0.");
      }
      if (!file?.size) throw new Error("Ajoute une photo du pagne.");
      if (!["image/jpeg","image/png","image/webp"].includes(file.type)) {
        throw new Error("La photo doit être au format JPG, PNG ou WebP.");
      }
      if (file.size > 5 * 1024 * 1024) throw new Error("La photo ne doit pas dépasser 5 Mo.");

      let image = "linear-gradient(135deg,#92400e,#f59e0b,#14532d)";

      const ext = file.name.split(".").pop()?.toLowerCase();
      const path = `${Date.now()}-${slugify(name)}.${ext}`;
      const upload = await supabase.storage.from("products").upload(path, file, { upsert:false });
      if (upload.error) throw upload.error;
      image = supabase.storage.from("products").getPublicUrl(path).data.publicUrl;

      const { error } = await supabase.from("products").insert({
        slug: `${slugify(name)}-${Date.now().toString().slice(-5)}`,
        reference,
        name,
        brand,
        type,
        price,
        available: true,
        description,
        image
      });
      if (error) throw error;
      router.push("/admin/produits"); router.refresh();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Impossible d’ajouter le produit.");
    }
    setLoading(false);
  }

  const field = "w-full rounded-2xl border border-neutral-300 px-4 py-3";
  return <form onSubmit={submit} className="mt-8 grid gap-5">
    <label>Référence <span className="text-xs font-normal text-neutral-500">(facultatif)</span><input name="reference" className={`${field} mt-2`} placeholder="Ex. WAX-007 — générée automatiquement si vide" /></label>
    <label>Nom du pagne <span className="text-red-600">*</span><input name="name" className={`${field} mt-2`} placeholder="Wax Soleil" required /></label>
    <div className="grid gap-5 sm:grid-cols-2"><label>Marque <span className="text-red-600">*</span><input name="brand" className={`${field} mt-2`} placeholder="Vlisco" required /></label><label>Type <span className="text-red-600">*</span><input name="type" className={`${field} mt-2`} placeholder="Wax hollandais" required /></label></div>
    <label>Prix (FCFA) <span className="text-red-600">*</span><input name="price" type="number" min="1" className={`${field} mt-2`} placeholder="25000" required /></label>
    <label>Photo <span className="text-red-600">*</span><input name="image" type="file" accept="image/jpeg,image/png,image/webp" className={`${field} mt-2 bg-white`} required /><span className="mt-1 block text-xs text-neutral-500">JPG, PNG ou WebP · 5 Mo maximum</span></label>
    <label>Description <span className="text-xs font-normal text-neutral-500">(facultatif)</span><textarea name="description" className={`${field} mt-2 min-h-32`} placeholder="Décris brièvement le pagne…" /></label>
    {message && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{message}</p>}
    <button disabled={loading} className="rounded-2xl bg-amber-900 px-5 py-3 font-bold text-white disabled:opacity-60">{loading ? "Publication…" : "Publier le pagne"}</button>
  </form>
}
