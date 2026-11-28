"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(e: FormEvent) {
    e.preventDefault();
    setLoading(true); setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setMessage(error.message);
      else { router.push("/admin/produits"); router.refresh(); }
    } catch { setMessage("Ajoute d’abord les clés Supabase dans .env.local."); }
    setLoading(false);
  }

  return <form onSubmit={submit} className="mt-6 space-y-4">
    <input className="w-full rounded-[4px] border border-neutral-300 px-4 py-3" type="email" placeholder="E-mail admin" value={email} onChange={e=>setEmail(e.target.value)} required />
    <input className="w-full rounded-[4px] border border-neutral-300 px-4 py-3" type="password" placeholder="Mot de passe" value={password} onChange={e=>setPassword(e.target.value)} required />
    {message && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{message}</p>}
    <button disabled={loading} className="w-full rounded-[4px] bg-cloth px-5 py-3 font-bold text-white disabled:opacity-60">{loading ? "Connexion…" : "Se connecter"}</button>
  </form>
}
