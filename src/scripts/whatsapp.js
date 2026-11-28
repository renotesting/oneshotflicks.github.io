// Read at build time. Without a number, every WhatsApp link is left out of the site.
import { site } from '../site.js';

const number = String(import.meta.env.PUBLIC_WHATSAPP_NUMBER || '').replace(/\D/g, '');

const GREETING = `Hi ${site.name}, I found your website and have a question about a photo shoot.`;

export const whatsappUrl = number
  ? `https://wa.me/${number}?text=${encodeURIComponent(GREETING)}`
  : null;
