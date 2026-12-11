const cors = {
  "Access-Control-Allow-Origin": "https://ygxd.hostingvibe.ru",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const reply = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });

const url = Deno.env.get("SUPABASE_URL")!;
const anon = Deno.env.get("SUPABASE_ANON_KEY")!;
const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

async function encrypt(value: string) {
  const raw = Deno.env.get("TELEGRAM_SETTINGS_ENCRYPTION_KEY");
  if (!raw) throw new Error("Encryption key is missing");
  const key = await crypto.subtle.importKey(
    "raw",
    Uint8Array.from(atob(raw), c => c.charCodeAt(0)),
    "AES-GCM",
    false,
    ["encrypt"],
  );
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    new TextEncoder().encode(value),
  );
  return {
    encrypted_token: btoa(String.fromCharCode(...new Uint8Array(data))),
    encryption_iv: btoa(String.fromCharCode(...iv)),
  };
}

async function decrypt(cipher: string, ivText: string) {
  const raw = Deno.env.get("TELEGRAM_SETTINGS_ENCRYPTION_KEY");
  if (!raw) throw new Error("Encryption key is missing");
  const key = await crypto.subtle.importKey(
    "raw",
    Uint8Array.from(atob(raw), c => c.charCodeAt(0)),
    "AES-GCM",
    false,
    ["decrypt"],
  );
  const data = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: Uint8Array.from(atob(ivText), c => c.charCodeAt(0)) },
    key,
    Uint8Array.from(atob(cipher), c => c.charCodeAt(0)),
  );
  return new TextDecoder().decode(data);
}

async function readSettings() {
  const r = await fetch(`${url}/rest/v1/telegram_settings?id=eq.1&select=*`, {
    headers: { apikey: service, Authorization: `Bearer ${service}` },
  });
  if (!r.ok) throw new Error("Could not read settings");
  const rows = await r.json();
  return rows[0] ?? null;
}

Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST" || req.headers.get("origin") !== "https://ygxd.hostingvibe.ru") {
    return reply({ error: "Forbidden" }, 403);
  }

  try {
    const bearer = req.headers.get("authorization") || "";
    const token = bearer.replace(/^Bearer\s+/i, "");
    if (!token) return reply({ error: "Unauthorized" }, 401);

    const userResponse = await fetch(`${url}/auth/v1/user`, {
      headers: { apikey: anon, Authorization: `Bearer ${token}` },
    });
    if (!userResponse.ok) return reply({ error: "Unauthorized" }, 401);
    const user = await userResponse.json();

    const adminResponse = await fetch(
      `${url}/rest/v1/admin_users?user_id=eq.${encodeURIComponent(user.id)}&select=user_id`,
      { headers: { apikey: service, Authorization: `Bearer ${service}` } },
    );
    if (!adminResponse.ok || !(await adminResponse.json()).length) {
      return reply({ error: "Admin access required" }, 403);
    }

    const body = await req.json();
    const action = body.action;

    if (action === "status") {
      const settings = await readSettings();
      return reply({
        configured: Boolean(settings?.encrypted_token && settings?.chat_id),
        enabled: Boolean(settings?.enabled),
        chat_id: settings?.chat_id || "",
      });
    }

    if (action === "save") {
      const chatId = String(body.chat_id || "").trim();
      const enabled = body.enabled === true;
      const current = await readSettings();
      let encrypted = {
        encrypted_token: current?.encrypted_token || "",
        encryption_iv: current?.encryption_iv || "",
      };

      if (typeof body.bot_token === "string" && body.bot_token.trim()) {
        if (body.bot_token.trim().length > 250) return reply({ error: "Invalid token" }, 400);
        encrypted = await encrypt(body.bot_token.trim());
      }

      if (!chatId || chatId.length > 100) return reply({ error: "Enter a valid Chat ID" }, 400);
      if (!encrypted.encrypted_token) return reply({ error: "Enter the Telegram bot token" }, 400);

      const r = await fetch(`${url}/rest/v1/telegram_settings?on_conflict=id`, {
        method: "POST",
        headers: {
          apikey: service,
          Authorization: `Bearer ${service}`,
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates,return=minimal",
        },
        body: JSON.stringify({
          id: 1,
          ...encrypted,
          chat_id: chatId,
          enabled,
          updated_at: new Date().toISOString(),
        }),
      });
      if (!r.ok) throw new Error("Could not save settings");
      return reply({ success: true });
    }

    if (action === "test") {
      const settings = await readSettings();
      if (!settings?.encrypted_token || !settings?.encryption_iv || !settings?.chat_id) {
        return reply({ error: "Save the bot token and Chat ID first" }, 400);
      }
      const botToken = await decrypt(settings.encrypted_token, settings.encryption_iv);
      const sent = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: settings.chat_id,
          text: "The Eternity Registry: Telegram connection test successful.",
        }),
      });
      const result = await sent.json();
      if (!sent.ok || !result.ok) return reply({ error: "Telegram test message failed" }, 502);
      return reply({ success: true });
    }

    return reply({ error: "Unknown action" }, 400);
  } catch {
    return reply({ error: "Telegram settings operation failed" }, 500);
  }
});
