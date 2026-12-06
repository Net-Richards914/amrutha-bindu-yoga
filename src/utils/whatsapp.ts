import { BUSINESS_INFO } from '../data/business';

export interface WhatsAppEnquiryPayload {
  name?: string;
  service?: string;
  preferredDate?: string;
  preferredTime?: string;
  sessionType?: string;
  message?: string;
}

export function isWhatsAppConfigured(): boolean {
  return Boolean(BUSINESS_INFO.whatsappNumber && BUSINESS_INFO.whatsappNumber.replace(/\D/g, '').length >= 8);
}

export function buildWhatsAppUrl(payload?: WhatsAppEnquiryPayload): string | null {
  if (!isWhatsAppConfigured()) {
    return null;
  }

  const digits = BUSINESS_INFO.whatsappNumber.replace(/\D/g, '');
  const lines = [
    `Namaste ${BUSINESS_INFO.name},`,
    'I would like to enquire about an appointment.',
  ];

  if (payload?.name) lines.push(`Name: ${payload.name}`);
  if (payload?.service) lines.push(`Service: ${payload.service}`);
  if (payload?.sessionType) lines.push(`Session Format: ${payload.sessionType}`);
  if (payload?.preferredDate) lines.push(`Preferred Date: ${payload.preferredDate}`);
  if (payload?.preferredTime) lines.push(`Preferred Time: ${payload.preferredTime}`);
  if (payload?.message) lines.push(`Notes: ${payload.message}`);

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${digits}?text=${text}`;
}
