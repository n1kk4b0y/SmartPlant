import { createClient } from "@supabase/supabase-js";
const url = "https://ktkqkboztztzgjdpjfyu.supabase.co";
const key = "sb_publishable_JpPwmvj9HqWNAtKaPSii7w_RRiZKhpU";
export const client = createClient(url, key, {
  auth: {
    flowType: "pkce",
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
export async function authSettings() {
  const response = await fetch(url + "/auth/v1/settings", {
    headers: { apikey: key },
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw Error("Supabase indisponível. Tente mais tarde.");
  return response.json();
}
