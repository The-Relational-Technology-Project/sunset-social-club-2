import { createServerFn } from "@tanstack/react-start";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: unknown) {
  if (!data || typeof data !== "object") throw new Error("Invalid payload");
  const d = data as Record<string, unknown>;
  const name = String(d["name"] ?? "").trim().slice(0, 100);
  const organization = String(d["organization"] ?? "").trim().slice(0, 200);
  const email = String(d["email"] ?? "").trim().toLowerCase().slice(0, 255);
  const links = String(d["links"] ?? "").trim().slice(0, 1000);
  const notes = String(d["notes"] ?? "").trim().slice(0, 2000);
  const company = String(d["company"] ?? "").slice(0, 200);
  if (!name || !organization || !emailRegex.test(email)) throw new Error("Required fields missing");
  return { name, organization, email, links, notes, company };
}

export const submitJoinapalooza = createServerFn({ method: "POST" })
  .inputValidator(validate)
  .handler(async ({ data }) => {
    const { processJoinapalooza } = await import("./joinapalooza.server");
    return processJoinapalooza(data);
  });
