"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Copy, MessageCircle, PackageCheck, PackageX } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { formatPrice, type Product } from "@/data/products";

export default function ProductQuickActions({product}:{product:Product}) {
  const router = useRouter();
  const [loading,setLoading] = useState(false);
  const [copied,setCopied] = useState(false);

  function productUrl() {
    return `${window.location.origin}/produit/${product.slug}`;
  }

  async function copyLink() {
    await navigator.clipboard.writeText(productUrl());
    setCopied(true);
    window.setTimeout(()=>setCopied(false),1800);
  }

  function shareOnWhatsApp() {
    const message = [
      "✨ Pagne disponible",
      `${product.name} — ${product.reference}`,
      `Prix : ${formatPrice(product.price)}`,
      "",
      `Voir les détails et commander 👇`,
      productUrl(),
    ].join("\n");
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");
  }

  async function toggleAvailability() {
    if (!product.id) return;
    setLoading(true);
    const {error} = await createClient().from("products").update({available:!product.available}).eq("id",product.id);
    setLoading(false);
    if (error) return window.alert(`Modification impossible : ${error.message}`);
    router.refresh();
  }

  return <div className="flex flex-wrap gap-2">
    <button type="button" onClick={toggleAvailability} disabled={loading} className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-3 py-2 text-xs font-bold hover:bg-neutral-50 disabled:opacity-50">
      {product.available?<PackageX size={14}/>:<PackageCheck size={14}/>} {product.available?"Marquer épuisé":"Remettre disponible"}
    </button>
    <button type="button" onClick={copyLink} className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-3 py-2 text-xs font-bold hover:bg-neutral-50">
      {copied?<Check size={14}/>:<Copy size={14}/>} {copied?"Lien copié":"Copier le lien"}
    </button>
    <button type="button" onClick={shareOnWhatsApp} className="inline-flex items-center gap-2 rounded-full bg-[#20a95a] px-3 py-2 text-xs font-bold text-white hover:bg-[#168a48]">
      <MessageCircle size={14}/> Partager
    </button>
  </div>;
}
