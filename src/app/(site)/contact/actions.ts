"use server";

import { z } from "zod";
import { headers } from "next/headers";
import { query, queryOne } from "@/lib/db";
import { CONTACT_SERVICES } from "@/lib/taxonomy";

export type ContactState = { ok: boolean; message: string; errors?: Record<string, string>; values?: Record<string, string> };

const schema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom complet.").max(120, "Nom trop long."),
  email: z.string().trim().email("Adresse électronique invalide.").max(160),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[+\d\s().]*$/, "Numéro de téléphone invalide.")
    .optional()
    .or(z.literal("")),
  service: z.enum(Object.keys(CONTACT_SERVICES) as [string, ...string[]], { message: "Choisissez l'objet de votre demande." }),
  subject: z.string().trim().min(4, "Précisez l'objet du message.").max(160),
  body: z.string().trim().min(20, "Votre message doit contenir au moins 20 caractères.").max(5000, "Message trop long (5 000 caractères maximum)."),
  consent: z.literal("on", { message: "Votre accord est nécessaire pour traiter la demande." }),
});

/**
 * Traitement du formulaire de contact : validation stricte, champ piège
 * contre les robots, délai minimal de saisie et limitation par adresse IP.
 */
export async function sendContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  const values = Object.fromEntries(["name", "email", "phone", "service", "subject", "body"].map((k) => [k, String(form.get(k) ?? "")]));

  // Champ invisible rempli uniquement par les robots, et envoi trop rapide.
  const startedAt = Number(form.get("started_at") ?? 0);
  if (form.get("website") || (startedAt && Date.now() - startedAt < 3000)) {
    return { ok: true, message: "Votre message a bien été transmis." };
  }

  const parsed = schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      errors[key] ??= issue.message;
    }
    return { ok: false, message: "Le formulaire contient des erreurs. Merci de les corriger.", errors, values };
  }

  const h = await headers();
  const ip = (h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "local").trim();
  const recent = await queryOne<{ n: string }>("SELECT COUNT(*) AS n FROM messages WHERE ip = $1 AND created_at > NOW() - INTERVAL '1 hour'", [ip]);
  if (Number(recent?.n ?? 0) >= 5) {
    return { ok: false, message: "Nombre maximal d'envois atteint. Merci de réessayer dans une heure.", values };
  }

  const d = parsed.data;
  await query("INSERT INTO messages (name, email, phone, subject, service, body, ip) VALUES ($1, $2, $3, $4, $5, $6, $7)", [d.name, d.email, d.phone || null, d.subject, d.service, d.body, ip]);
  return { ok: true, message: "Votre message a bien été transmis aux services du ministère. Une réponse vous sera adressée à l'adresse électronique indiquée." };
}
