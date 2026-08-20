import { redirect } from "next/navigation";
import { hasSupabaseConfig } from "./config";
import { createClient } from "./server";

export async function requireAdmin() {
  if (!hasSupabaseConfig) return null;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  return user;
}
