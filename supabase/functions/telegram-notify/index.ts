import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://ygxd.hostingvibe.ru",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST" || req.headers.get("origin") !== "https://ygxd.hostingvibe.ru") {
    return json({ error: "Forbidden" }, 403);
  }

  try {
    const body = await req.json();
    const { name, email } = body;
    const type = body.type === "briefing" ? "briefing" : "crypto";

    if (typeof name !== "string" || name.trim().length < 1 || name.length > 120 ||
        typeof email !== "string" || email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return json({ error: "Invalid name or email" }, 400);
    }

    let briefingDetails = "";

    if (type === "briefing") {
      const telegram = body.telegram ?? "";
      const comment = body.comment ?? "";
      const amount = body.amount;

      if (typeof telegram !== "string" || telegram.length > 64 ||
          (telegram.trim() !== "" && !/^@?[A-Za-z0-9_]{5,32}$/.test(telegram.trim()))) {
        return json({ error: "Invalid Telegram username" }, 400);
      }
      if (typeof comment !== "string" || comment.length > 2000) {
        return json({ error: "Comment is too long" }, 400);
      }
      if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
        return json({ error: "Invalid planned contribution" }, 400);
      }

      const url = Deno.env.get("SUPABASE_URL")!;
      const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
      const contentResponse = await fetch(
        `${url}/rest/v1/site_content?id=eq.1&select=content`,
        { headers: { apikey: service, Authorization: `Bearer ${service}` } }
      );
      if (!contentResponse.ok) throw new Error("Site settings unavailable");

      const contentRows = await contentResponse.json();
      const configuredMinimum = Number(contentRows[0]?.content?.links?.briefingMinAmount);
      const minimum = Number.isFinite(configuredMinimum) && configuredMinimum >= 1
        ? configuredMinimum
        : 1000;

      if (amount < minimum) {
        return json({ error: `Minimum planned contribution is $${minimum}.` }, 400);
      }

      briefingDetails = [
        "New Private Research Briefing request — The Eternity Registry",
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        `Telegram: ${telegram.trim() || "Not provided"}`,
        `Planned contribution: $${amount.toLocaleString("en-US")} USD`,
        `Comment: ${comment.trim() || "None"}`,
        "Status: REQUEST — no payment received or verified.",
      ].join("\n");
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
      return json({ success: true, skipped: true });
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

    const message = type === "briefing" ? briefingDetails : [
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

    return json({ success: true });
  } catch {
    return json({ error: "Notification could not be sent" }, 500);
  }
});
