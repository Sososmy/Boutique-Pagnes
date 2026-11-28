"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LogoutButton() {
  const router = useRouter();
  const [loading,setLoading] = useState(false);
  async function logout() {
    setLoading(true);
    await createClient().auth.signOut();
    router.push("/admin/login"); router.refresh();
  }
  return <button type="button" onClick={logout} disabled={loading} className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-4 py-3 text-sm font-bold hover:bg-neutral-50 disabled:opacity-50">
    <LogOut size={16}/>{loading ? "Déconnexion…" : "Se déconnecter"}
  </button>;
}
