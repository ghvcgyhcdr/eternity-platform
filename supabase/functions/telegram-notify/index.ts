import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://ygxd.hostingvibe.ru",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST" || req.headers.get("origin") !== "https://ygxd.hostingvibe.ru") {
    return new Response(JSON.stringify({ error: "Forbidden" }), {
      status: 403,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const { name, email } = await req.json();

    if (typeof name !== "string" || name.trim().length < 1 || name.length > 120 ||
        typeof email !== "string" || email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(JSON.stringify({ error: "Invalid name or email" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const url = Deno.env.get("SUPABASE_URL")!;
    const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const raw = Deno.env.get("TELEGRAM_SETTINGS_ENCRYPTION_KEY");
    if (!raw) throw new Error("Encryption key missing");

    const settingsResponse = await fetch(
      `${url}/rest/v1/telegram_settings?id=eq.1&select=*`,
      { headers: { apikey: service, Authorization: `Bearer ${service}` } }
    );
    if (!settingsResponse.ok) throw new Error("Settings unavailable");

    const rows = await settingsResponse.json();
    const settings = rows[0];
    if (!settings || !settings.enabled) {
      return new Response(JSON.stringify({ success: true, skipped: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!settings.encrypted_token || !settings.encryption_iv || !settings.chat_id) {
      throw new Error("Telegram settings incomplete");
    }

    const key = await crypto.subtle.importKey(
      "raw", Uint8Array.from(atob(raw), c => c.charCodeAt(0)),
      "AES-GCM", false, ["decrypt"]
    );
    const decrypted = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: Uint8Array.from(atob(settings.encryption_iv), c => c.charCodeAt(0)) },
      key, Uint8Array.from(atob(settings.encrypted_token), c => c.charCodeAt(0))
    );
    const token = new TextDecoder().decode(decrypted);
    const chatId = settings.chat_id;

    const message = [
      "New crypto transfer notification — The Eternity Registry",
      `Name / Heir: ${name.trim()}`,
      `Email: ${email.trim()}`,
      "Contribution: Early Access",
      "Payment status: NOT VERIFIED — please check the blockchain manually.",
    ].join("\n");

    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: message }),
    });

    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error("Telegram delivery failed");

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch {
    return new Response(JSON.stringify({ error: "Notification could not be sent" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
