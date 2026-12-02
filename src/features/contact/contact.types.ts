export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  interests: string[];
}

export interface ContactSubmissionResult {
  id?: string;
  success: boolean;
}
