"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function DeleteProductButton({id,name,image}:{id:number;name:string;image:string}) {
  const router = useRouter();
  const [loading,setLoading] = useState(false);

  async function removeProduct() {
    if (!window.confirm(`Supprimer définitivement « ${name} » ?`)) return;
    setLoading(true);
    const supabase = createClient();
    const {error} = await supabase.from("products").delete().eq("id",id);
    if (error) {
      setLoading(false);
      window.alert(`Suppression impossible : ${error.message}`);
      return;
    }
    const marker = "/storage/v1/object/public/products/";
    if (image.includes(marker)) {
      const path = decodeURIComponent(image.split(marker)[1] || "");
      if (path) await supabase.storage.from("products").remove([path]);
    }
    router.refresh();
  }

  return <button type="button" onClick={removeProduct} disabled={loading} className="inline-flex items-center justify-center gap-2 rounded-full bg-red-50 px-4 py-2.5 text-xs font-extrabold text-red-700 transition hover:bg-red-100 disabled:cursor-wait disabled:opacity-50">
    <Trash2 size={15}/>{loading ? "Suppression…" : "Supprimer"}
  </button>;
}
