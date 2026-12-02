import type { ContactMessage } from "./contact.types";

export function validateContactMessage(input: ContactMessage) {
  return {
    name: input.name.trim().length > 1,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim()),
    message: input.message.trim().length >= 10,
  };
}

export function buildContactMailto(input: ContactMessage, recipient: string) {
  const clean = {
    name: input.name.trim(),
    email: input.email.trim(),
    message: input.message.trim(),
    interests: input.interests.length ? input.interests.join(", ") : "Not specified",
  };
  return `mailto:${recipient}?subject=${encodeURIComponent(`New story from ${clean.name}`)}&body=${encodeURIComponent(`Name: ${clean.name}\nEmail: ${clean.email}\nInterested in: ${clean.interests}\n\n${clean.message}`)}`;
}
