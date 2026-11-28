"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Product } from "@/data/products";

const slugify = (value:string) => value.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
const STORAGE_MARKER = "/storage/v1/object/public/products/";

// Formulaire commun : ajout d'un pagne (sans `product`) ou modification (avec `product`).
export default function ProductForm({product}:{product?:Product}) {
  const editing = Boolean(product?.id);
  const router = useRouter();
  const [message,setMessage] = useState("");
  const [loading,setLoading] = useState(false);
  const [preview,setPreview] = useState<string>(product?.image?.startsWith("http") ? product.image : "");

  async function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault(); setLoading(true); setMessage("");
    const form = new FormData(e.currentTarget);
    const supabase = createClient();
    let uploadedPath = "";
    try {
      const name = String(form.get("name") || "").trim();
      const brand = String(form.get("brand") || "").trim();
      const type = String(form.get("type") || "").trim();
      const price = Number(form.get("price"));
      const description = String(form.get("description") || "").trim();
      const typedReference = String(form.get("reference") || "").trim();
      const available = form.get("available") === "on";
      const file = form.get("image") as File | null;
      const hasNewFile = Boolean(file && file.size);

      if (!name || !brand || !type || !Number.isFinite(price) || price <= 0) {
        throw new Error("Remplis le nom, la marque, le type et un prix supérieur à 0.");
      }
      if (!editing && !hasNewFile) throw new Error("Ajoute une photo du pagne.");
      if (hasNewFile && file) {
        if (!["image/jpeg","image/png","image/webp"].includes(file.type)) throw new Error("La photo doit être au format JPG, PNG ou WebP.");
        if (file.size > 5 * 1024 * 1024) throw new Error("La photo ne doit pas dépasser 5 Mo.");
      }

      // 1) Envoi de la nouvelle photo, s'il y en a une.
      let image = product?.image ?? "";
      if (hasNewFile && file) {
        const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
        uploadedPath = `${Date.now()}-${slugify(name)}.${ext}`;
        const upload = await supabase.storage.from("products").upload(uploadedPath, file, { upsert:false });
        if (upload.error) { uploadedPath = ""; throw upload.error; }
        image = supabase.storage.from("products").getPublicUrl(uploadedPath).data.publicUrl;
      }

      // 2) Enregistrement du produit.
      // En modification, le slug ne change pas : les liens déjà partagés restent valides.
      if (editing && product?.id) {
        const { error } = await supabase.from("products").update({
          reference: typedReference || product.reference, name, brand, type, price, available, description, image,
        }).eq("id", product.id);
        if (error) throw error;

        // 3) Suppression de l'ancienne photo si elle a été remplacée.
        if (hasNewFile && product.image.includes(STORAGE_MARKER)) {
          const oldPath = decodeURIComponent(product.image.split(STORAGE_MARKER)[1] || "");
          if (oldPath) await supabase.storage.from("products").remove([oldPath]);
        }
      } else {
        const { error } = await supabase.from("products").insert({
          slug: `${slugify(name)}-${Date.now().toString().slice(-5)}`,
          reference: typedReference || `PG-${Date.now().toString().slice(-6)}`,
          name, brand, type, price, available, description, image,
        });
        if (error) throw error;
      }

      router.push("/admin/produits"); router.refresh();
    } catch (err) {
      // Si l'enregistrement échoue, on retire la photo envoyée pour ne pas laisser de fichier orphelin.
      if (uploadedPath) await supabase.storage.from("products").remove([uploadedPath]);
      const msg = err instanceof Error ? err.message : "";
      setMessage(msg.includes("duplicate") && msg.includes("reference") ? "Cette référence existe déjà." : msg || "Enregistrement impossible.");
      setLoading(false);
    }
  }

  const field = "w-full rounded-[4px] border border-neutral-300 px-4 py-3";
  return <form onSubmit={submit} className="mt-8 grid gap-5">
    <label>Référence <span className="text-xs font-normal text-neutral-500">(facultatif)</span><input name="reference" defaultValue={product?.reference} className={`${field} mt-2`} placeholder="Ex. WAX-007 — générée automatiquement si vide" /></label>
    <label>Nom du pagne <span className="text-red-600">*</span><input name="name" defaultValue={product?.name} className={`${field} mt-2`} placeholder="Wax Soleil" required /></label>
    <div className="grid gap-5 sm:grid-cols-2"><label>Marque <span className="text-red-600">*</span><input name="brand" defaultValue={product?.brand} className={`${field} mt-2`} placeholder="Vlisco" required /></label><label>Type <span className="text-red-600">*</span><input name="type" defaultValue={product?.type} className={`${field} mt-2`} placeholder="Wax hollandais" required /></label></div>
    <label>Prix (FCFA) <span className="text-red-600">*</span><input name="price" type="number" min="1" defaultValue={product?.price} className={`${field} mt-2`} placeholder="25000" required /></label>
    <div>
      <label>Photo {editing ? <span className="text-xs font-normal text-neutral-500">(laisser vide pour garder la photo actuelle)</span> : <span className="text-red-600">*</span>}
        <input name="image" type="file" accept="image/jpeg,image/png,image/webp" className={`${field} mt-2 bg-white`} required={!editing}
          onChange={e=>{const f=e.target.files?.[0]; if(f) setPreview(URL.createObjectURL(f));}} />
      </label>
      <span className="mt-1 block text-xs text-neutral-500">JPG, PNG ou WebP · 5 Mo maximum</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {preview && <img src={preview} alt="Aperçu de la photo" className="mt-3 h-40 w-32 rounded-[4px] object-cover shadow" />}
    </div>
    <label>Description <span className="text-xs font-normal text-neutral-500">(facultatif)</span><textarea name="description" defaultValue={product?.description} className={`${field} mt-2 min-h-32`} placeholder="Décris brièvement le pagne…" /></label>
    <label className="flex items-center gap-3 rounded-[4px] border border-neutral-300 bg-white px-4 py-3"><input name="available" type="checkbox" defaultChecked={product?.available ?? true} className="size-5 accent-[var(--color-cloth)]" /> Disponible à la vente</label>
    {message && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{message}</p>}
    <div className="flex flex-wrap gap-3">
      <button disabled={loading} className="rounded-[4px] bg-cloth px-5 py-3 font-bold text-white disabled:opacity-60">{loading ? "Enregistrement…" : editing ? "Enregistrer les modifications" : "Publier le pagne"}</button>
      <button type="button" onClick={()=>router.push("/admin/produits")} className="rounded-[4px] border border-neutral-300 px-5 py-3 font-bold">Annuler</button>
    </div>
  </form>
}
