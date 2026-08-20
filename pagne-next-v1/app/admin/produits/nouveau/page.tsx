import NewProductForm from "@/components/admin/NewProductForm";
import { requireAdmin } from "@/lib/supabase/auth";
export default async function NewProductPage(){await requireAdmin(); return <main className="mx-auto max-w-2xl px-5 py-16"><p className="text-sm font-bold uppercase tracking-[.2em] text-amber-800">Administration</p><h1 className="mt-2 text-4xl font-black">Ajouter un pagne</h1><NewProductForm/></main>}
