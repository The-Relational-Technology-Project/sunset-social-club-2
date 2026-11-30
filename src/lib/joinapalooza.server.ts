// Server-only helpers for the /joinapalooza interest form.
import { getRequestHeader } from "@tanstack/react-start/server";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const FROM = "Sunset Social Club <notifications@sunsetsocialclub.org>";
const NOTIFY_TO = "oursunsetsocialclub@gmail.com";
const WINDOW_MINUTES = 60;
const MAX_PER_WINDOW = 5;

async function hashIp(ip: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`jap:${ip}`));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
}
function clientIp() {
  const first = (getRequestHeader("x-forwarded-for") ?? "").split(",")[0]?.trim();
  return first || getRequestHeader("cf-connecting-ip") || "unknown";
}
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

type Input = { name: string; organization: string; email: string; links: string; notes: string; company: string };

async function notify(i: Input) {
  const key = process.env["RESEND_API_KEY"];
  if (!key) return;
  const fields: [string, string][] = [
    ["Name", i.name], ["Group or organization", i.organization], ["Email", i.email],
    ["Website or links", i.links], ["Notes", i.notes],
  ];
  const html = `<div style="font-family:Nunito,Arial,sans-serif;max-width:640px;padding:24px;"><h1 style="font-size:20px;margin:0 0 16px;">New Join-A-Palooza signup</h1>${fields
    .map(([l, v]) => `<div style="margin-bottom:14px;"><div style="font-size:12px;color:#888;text-transform:uppercase;">${l}</div><div style="font-size:15px;white-space:pre-wrap;">${esc(v || "(empty)")}</div></div>`)
    .join("")}</div>`;
  const text = fields.map(([l, v]) => `${l}:\n${v || "(empty)"}`).join("\n\n");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      from: FROM, to: [NOTIFY_TO], reply_to: i.email,
      subject: `Join-A-Palooza signup: ${i.organization}`, html, text,
      tags: [{ name: "template", value: "joinapalooza-signup" }],
    }),
  });
  if (!res.ok) console.warn("joinapalooza notify failed", res.status, await res.text());
}

export async function processJoinapalooza(input: Input) {
  // Honeypot: bots fill the hidden field. Pretend success.
  if (input.company) return { ok: true as const, rateLimited: false as const };
  const ipHash = await hashIp(clientIp());
  const since = new Date(Date.now() - WINDOW_MINUTES * 60_000).toISOString();
  const { count } = await supabaseAdmin.from("joinapalooza_signups")
    .select("id", { count: "exact", head: true }).eq("ip_hash", ipHash).gte("created_at", since);
  if ((count ?? 0) >= MAX_PER_WINDOW) return { ok: false as const, rateLimited: true as const };
  const { error } = await supabaseAdmin.from("joinapalooza_signups").insert({
    name: input.name, organization: input.organization, email: input.email,
    links: input.links || null, notes: input.notes || null, ip_hash: ipHash,
  });
  if (error) throw new Error(error.message);
  try { await notify(input); } catch (e) { console.warn("joinapalooza notify failed", e); }
  return { ok: true as const, rateLimited: false as const };
}
