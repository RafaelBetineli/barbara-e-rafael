// Placeholder for the future backend. Nothing is stored yet: calls fail honestly
// instead of pretending a submission succeeded.
export interface RSVPPayload {
  full_name: string;
  phone: string;
  email: string | null;
  guest_count: number;
  dietary_restrictions: string | null;
  message: string | null;
  message_public: boolean;
}

export interface PublicMessage {
  id: string;
  name: string;
  message: string;
  created_at: string;
}

export async function submitRSVP(_payload: RSVPPayload): Promise<void> {
  throw new Error("RSVP backend not configured yet");
}

export async function loadPublicMessages(): Promise<PublicMessage[]> {
  return [];
}
