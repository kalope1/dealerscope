"use server";
import { createClient } from "..@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function signIn(formData: FormData) {
  const supabase = await createClient();
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: error.message };
  revalidatePath("/");
  return { ok: true };
}
export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/");
}
export async function addVehicle(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Please sign in.");
  const payload = {
    stock_number: String(formData.get("stock_number") || "").trim(),
    vin: String(formData.get("vin") || "").trim(),
    year: Number(formData.get("year")) || null,
    make: String(formData.get("make") || "").trim(),
    model: String(formData.get("model") || "").trim(),
    mileage: Number(formData.get("mileage")) || null,
    acquisition_cost: Number(formData.get("acquisition_cost")) || 0,
    status: String(formData.get("status") || "In Recon")
  };
  if (!payload.stock_number || !payload.vin) throw new Error("Stock number and VIN are required.");
  const { error } = await supabase.from("vehicles").insert(payload);
  if (error) throw new Error(error.message);
  revalidatePath("/");
}
export async function addRecon(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Please sign in.");
  const payload = {
    vehicle_id: String(formData.get("vehicle_id")),
    category: String(formData.get("category")),
    description: String(formData.get("description") || ""),
    vendor: String(formData.get("vendor") || ""),
    cost: Number(formData.get("cost")) || 0,
    status: String(formData.get("status") || "Completed")
  };
  const { error } = await supabase.from("recon_items").insert(payload);
  if (error) throw new Error(error.message);
  revalidatePath("/");
}
