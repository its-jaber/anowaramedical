export interface AppointmentPayload {
  fullName: string;
  phone: string;
  serviceSlug: string;
  preferredDate: string;
  message: string;
}

export interface AppointmentResult {
  ok: boolean;
}

// Single seam for appointment submission. The form is static for this build —
// it resolves immediately so the UI can show a success state and WhatsApp/tel
// fallback without losing the lead.
// TODO: connect to n8n webhook / API here. Replace the body with a fetch()
// call to the automation endpoint once available; the payload shape above
// should not need to change.
export async function submitAppointment(payload: AppointmentPayload): Promise<AppointmentResult> {
  void payload;
  return { ok: true };
}
