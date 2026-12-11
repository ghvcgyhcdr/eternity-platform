import { defaultContent, type Content } from './content';

const URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const SESSION_KEY = 'eternity-registry.admin-session.v1';

type Session = { access_token: string; refresh_token: string; expires_at?: number; user?: { id: string; email?: string } };
export const supabaseConfigured = Boolean(URL && KEY);

function headers(token?: string) {
  return { apikey: KEY || '', Authorization: `Bearer ${token || KEY || ''}`, 'Content-Type': 'application/json' };
}
export function getSession(): Session | null {
  try { const s = sessionStorage.getItem(SESSION_KEY); return s ? JSON.parse(s) as Session : null; } catch { return null; }
}
function setSession(s: Session | null) { if (s) sessionStorage.setItem(SESSION_KEY, JSON.stringify(s)); else sessionStorage.removeItem(SESSION_KEY); }
export async function signIn(email: string, password: string): Promise<Session> {
  if (!supabaseConfigured) throw new Error('Сначала укажите VITE_SUPABASE_URL и VITE_SUPABASE_ANON_KEY в настройках сборки.');
  const r = await fetch(`${URL}/auth/v1/token?grant_type=password`, { method: 'POST', headers: headers(), body: JSON.stringify({ email, password }) });
  const data = await r.json();
  if (!r.ok) throw new Error(data.msg || data.message || 'Не удалось войти. Проверьте e-mail и пароль.');
  const s = { ...data, expires_at: Math.floor(Date.now()/1000) + (data.expires_in || 3600) } as Session;
  setSession(s); return s;
}
export function signOut() { setSession(null); }
export async function isAdmin(): Promise<boolean> {
  const s = getSession(); if (!s?.access_token) return false;
  const r = await fetch(`${URL}/rest/v1/admin_users?select=user_id&user_id=eq.${encodeURIComponent(s.user?.id || '')}`, { headers: headers(s.access_token) });
  return r.ok && (await r.json()).length > 0;
}
export async function fetchContent(): Promise<Content> {
  if (!supabaseConfigured) return defaultContent;
  try {
    const r = await fetch(`${URL}/rest/v1/site_content?select=content&id=eq.1`, { headers: headers() });
    if (!r.ok) return defaultContent;
    const rows = await r.json();
    if (!rows[0]?.content) return defaultContent;
    const c = rows[0].content as Content;
    return { ...defaultContent, ...c, links: { ...defaultContent.links, ...c.links, wallets: { ...defaultContent.links.wallets, ...(c.links?.wallets || {}) } } };
  } catch { return defaultContent; }
}
export async function saveRemoteContent(content: Content) {
  const s = getSession(); if (!s?.access_token) throw new Error('Сессия истекла. Войдите снова.');
  const r = await fetch(`${URL}/rest/v1/site_content?on_conflict=id`, { method: 'POST', headers: { ...headers(s.access_token), Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ id: 1, content, updated_at: new Date().toISOString() }) });
  if (!r.ok) { const d = await r.json().catch(() => ({})); throw new Error(d.message || d.error || 'Не удалось сохранить изменения. Проверьте права администратора и SQL-настройки.'); }
}
export async function uploadAsset(file: File): Promise<string> {
  const s = getSession(); if (!s?.access_token) throw new Error('Сессия истекла.');
  const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
  const path = `${Date.now()}-${safe}`;
  const r = await fetch(`${URL}/storage/v1/object/site-assets/${path}`, { method: 'POST', headers: { apikey: KEY || '', Authorization: `Bearer ${s.access_token}`, 'x-upsert': 'false', 'Content-Type': file.type || 'application/octet-stream' }, body: file });
  if (!r.ok) { const d = await r.json().catch(() => ({})); throw new Error(d.message || 'Не удалось загрузить файл. Проверьте Storage policies.'); }
  return `${URL}/storage/v1/object/public/site-assets/${path}`;
}

export async function sendTelegramNotification(payload: { name: string; email: string }) {
  if (!supabaseConfigured) throw new Error('Supabase не настроен.');
  const r = await fetch(`${URL}/functions/v1/telegram-notify`, {
    method: 'POST',
    headers: {
      apikey: KEY || '',
      Authorization: `Bearer ${KEY || ''}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'Не удалось отправить уведомление.');
}

export async function telegramAdminRequest(payload: {
  action: 'status' | 'save' | 'test';
  bot_token?: string;
  chat_id?: string;
  enabled?: boolean;
}) {
  const session = getSession();
  if (!supabaseConfigured || !session?.access_token) {
    throw new Error('Сначала войдите в админ-панель.');
  }

  const r = await fetch(`${URL}/functions/v1/telegram-admin`, {
    method: 'POST',
    headers: {
      apikey: KEY || '',
      Authorization: `Bearer ${session.access_token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || 'Ошибка управления Telegram-ботом.');
  return data;
}
