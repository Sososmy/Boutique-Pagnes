import LoginForm from "@/components/admin/LoginForm";
import { hasSupabaseConfig } from "@/lib/supabase/config";

export default function AdminLoginPage() {
  return <main className="mx-auto max-w-md px-5 py-20">
    <p className="text-sm font-bold uppercase tracking-[.2em] text-amber-800">Administration</p>
    <h1 className="mt-2 text-4xl font-black">Connexion</h1>
    <p className="mt-3 text-neutral-600">Cet espace permettra d’ajouter, modifier et retirer les pagnes sans toucher au code.</p>
    {!hasSupabaseConfig && <div className="mt-6 rounded-2xl bg-amber-100 p-4 text-sm text-amber-950"><b>Mode préparation :</b> Supabase n’est pas encore connecté. Copie <code>.env.example</code> vers <code>.env.local</code> puis ajoute tes clés.</div>}
    <LoginForm />
  </main>
}
