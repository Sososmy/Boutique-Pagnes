import { redirect } from "next/navigation";
import { hasSupabaseConfig } from "./config";
import { createClient } from "./server";

export async function requireAdmin() {
  if (!hasSupabaseConfig) return null;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  // Vérifie que le compte connecté figure bien dans la table admins.
  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) {
    await supabase.auth.signOut();
    redirect("/admin/login?erreur=acces");
  }
  return user;
}
