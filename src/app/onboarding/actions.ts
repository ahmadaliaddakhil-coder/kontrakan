"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function createHouse(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data: house, error: houseError } = await supabase
    .from("house")
    .insert({ name: formData.get("name") as string })
    .select()
    .single();

  if (houseError) redirect("/onboarding?error=" + houseError.message);

  await supabase.from("member").insert({
    house_id: house.id,
    user_id: user.id,
    name: formData.get("displayName") as string,
  });

  redirect("/dashboard");
}

export async function joinHouse(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { error } = await supabase.from("member").insert({
    house_id: formData.get("houseId") as string,
    user_id: user.id,
    name: formData.get("displayName") as string,
  });

  if (error) redirect("/onboarding?error=" + error.message);

  redirect("/dashboard");
}
