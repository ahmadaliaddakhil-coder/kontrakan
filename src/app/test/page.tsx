// src/app/test/page.tsx
import { createClient } from "@/lib/supabase/server";

export default async function TestPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("house").select("*");

  return <pre>{JSON.stringify({ data, error }, null, 2)}</pre>;
}
