/**
 * Normalizes a raw BR phone string into E.164-ish digits ("55" + DDD +
 * number) for wa.me, or returns null when it can't be trusted as a real
 * phone number. Never guesses a country/area code that wasn't present.
 */
export function normalizeBrazilianPhone(raw: string | null | undefined): string | null {
  if (!raw) return null;

  const digits = raw.replace(/\D/g, "");
  if (!digits) return null;

  // Already has the country code.
  if (digits.startsWith("55") && (digits.length === 12 || digits.length === 13)) {
    return digits;
  }

  // DDD + number, no country code (10 digits landline, 11 digits mobile).
  if (digits.length === 10 || digits.length === 11) {
    return `55${digits}`;
  }

  return null;
}

export interface WhatsAppTemplateContext {
  nome: string;
  nicho: string;
  cidade: string;
}

export function interpolateTemplate(
  template: string,
  context: WhatsAppTemplateContext,
): string {
  return template
    .replaceAll("{{nome}}", context.nome)
    .replaceAll("{{nicho}}", context.nicho)
    .replaceAll("{{cidade}}", context.cidade);
}

/**
 * Builds a wa.me deep link with a prefilled, template-interpolated message.
 * Returns null when the phone doesn't normalize to a valid BR number — the
 * UI must never fabricate a WhatsApp contact.
 */
export function buildWhatsAppLink(
  phoneRaw: string | null | undefined,
  template: string,
  context: WhatsAppTemplateContext,
): string | null {
  const normalized = normalizeBrazilianPhone(phoneRaw);
  if (!normalized) return null;

  const text = interpolateTemplate(template, context);
  return `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`;
}
