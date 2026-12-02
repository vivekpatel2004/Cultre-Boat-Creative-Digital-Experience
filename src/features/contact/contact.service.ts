import { apiRequest } from "../../core/api/apiClient";
import type { ContactMessage, ContactSubmissionResult } from "./contact.types";

/** Business logic for contact submissions. UI validation stays in the form. */
export function normalizeContactMessage(input: ContactMessage): ContactMessage {
  return {
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    message: input.message.trim(),
    interests: input.interests.map((item) => item.trim()).filter(Boolean),
  };
}

/**
 * Connect this service to POST /api/contact when the backend is enabled.
 * The existing mailto flow remains untouched until that integration is requested.
 */
export function submitContactMessage(input: ContactMessage) {
  return apiRequest<ContactSubmissionResult>(
    "/api/contact",
    { method: "POST", body: normalizeContactMessage(input) },
  );
}
