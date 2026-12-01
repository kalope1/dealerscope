import { createClient } from "..@/lib/supabase/server";
import { redirect } from "next/navigation";
import Login from "./ui/login";
import Dashboard from "./ui/dashboard";

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return <Login />;
  const { data: vehicles } = await supabase.from("vehicles").select("*, recon_items(cost)").order("created_at", { ascending: false });
  return <Dashboard email={user.email ?? ""} vehicles={vehicles ?? []} />;
}
