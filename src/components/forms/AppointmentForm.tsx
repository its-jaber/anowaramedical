"use client";

import { useId, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import { services, buildTelLink, buildWhatsAppLink } from "@/lib/business";
import { submitAppointment, type AppointmentPayload } from "@/lib/appointment";

const PHONE_PATTERN = /^(?:\+?88)?0?1[3-9]\d{8}$/;

interface FormState {
  fullName: string;
  phone: string;
  serviceSlug: string;
  preferredDate: string;
  message: string;
}

const initialState: FormState = {
  fullName: "",
  phone: "",
  serviceSlug: "",
  preferredDate: "",
  message: "",
};

type FormErrors = Partial<Record<keyof FormState, string>>;

export default function AppointmentForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<AppointmentPayload | null>(null);

  const nameId = useId();
  const phoneId = useId();
  const serviceId = useId();
  const dateId = useId();
  const messageId = useId();

  function validate(values: FormState): FormErrors {
    const next: FormErrors = {};
    if (!values.fullName.trim()) next.fullName = "Please enter your full name.";
    if (!values.phone.trim()) {
      next.phone = "Please enter a phone number.";
    } else if (!PHONE_PATTERN.test(values.phone.trim().replace(/[\s-]/g, ""))) {
      next.phone = "Please enter a valid Bangladeshi phone number, e.g. 01XXXXXXXXX.";
    }
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    const payload: AppointmentPayload = {
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      serviceSlug: form.serviceSlug,
      preferredDate: form.preferredDate,
      message: form.message.trim(),
    };
    await submitAppointment(payload);
    setSubmitting(false);
    setSubmitted(payload);
  }

  if (submitted) {
    const serviceName = services.find((s) => s.slug === submitted.serviceSlug)?.name;
    const whatsAppText = [
      `Hello, I would like to request an appointment.`,
      `Name: ${submitted.fullName}`,
      `Phone: ${submitted.phone}`,
      serviceName ? `Service: ${serviceName}` : null,
      submitted.preferredDate ? `Preferred date: ${submitted.preferredDate}` : null,
      submitted.message ? `Notes: ${submitted.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        role="status"
        className="rounded-xl border border-primary-200 bg-primary-50 p-8 text-center"
      >
        <CheckCircle2 size={40} className="mx-auto text-primary-700" />
        <h3 className="mt-4 font-serif text-xl font-semibold text-ink-900">
          Thanks — we&rsquo;ll call you to confirm.
        </h3>
        <p className="mt-2 text-ink-600 max-w-md mx-auto">
          Your request has been recorded. To speed things up, you can also reach us directly
          on WhatsApp or by phone.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
          <Button href={buildWhatsAppLink(whatsAppText)} variant="accent" size="md" external>
            <MessageCircle size={16} /> Confirm on WhatsApp
          </Button>
          <Button href={buildTelLink()} variant="secondary" size="md">
            <Phone size={16} /> Call us now
          </Button>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(initialState);
            setSubmitted(null);
          }}
          className="mt-6 text-sm font-medium text-primary-700 hover:text-primary-800 underline underline-offset-2"
        >
          Submit another request
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-label="Appointment request form">
      <div>
        <label htmlFor={nameId} className="block text-sm font-medium text-ink-800">
          Full name <span className="text-accent-600">*</span>
        </label>
        <input
          id={nameId}
          name="fullName"
          type="text"
          autoComplete="name"
          value={form.fullName}
          onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? `${nameId}-error` : undefined}
          className="mt-1.5 w-full rounded-md border border-ink-200 px-3.5 py-2.5 text-ink-900 placeholder:text-ink-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
          placeholder="e.g. Rahima Khatun"
        />
        {errors.fullName && (
          <p id={`${nameId}-error`} className="mt-1.5 text-sm text-accent-700">
            {errors.fullName}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={phoneId} className="block text-sm font-medium text-ink-800">
          Phone <span className="text-accent-600">*</span>
        </label>
        <input
          id={phoneId}
          name="phone"
          type="tel"
          autoComplete="tel"
          value={form.phone}
          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? `${phoneId}-error` : undefined}
          className="mt-1.5 w-full rounded-md border border-ink-200 px-3.5 py-2.5 text-ink-900 placeholder:text-ink-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
          placeholder="01XXXXXXXXX"
        />
        {errors.phone && (
          <p id={`${phoneId}-error`} className="mt-1.5 text-sm text-accent-700">
            {errors.phone}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={serviceId} className="block text-sm font-medium text-ink-800">
          Service needed
        </label>
        <select
          id={serviceId}
          name="serviceSlug"
          value={form.serviceSlug}
          onChange={(e) => setForm((f) => ({ ...f, serviceSlug: e.target.value }))}
          className="mt-1.5 w-full rounded-md border border-ink-200 bg-white px-3.5 py-2.5 text-ink-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
        >
          <option value="">Select a service (optional)</option>
          {services.map((service) => (
            <option key={service.slug} value={service.slug}>
              {service.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={dateId} className="block text-sm font-medium text-ink-800">
          Preferred date
        </label>
        <input
          id={dateId}
          name="preferredDate"
          type="date"
          value={form.preferredDate}
          onChange={(e) => setForm((f) => ({ ...f, preferredDate: e.target.value }))}
          className="mt-1.5 w-full rounded-md border border-ink-200 px-3.5 py-2.5 text-ink-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
        />
      </div>

      <div>
        <label htmlFor={messageId} className="block text-sm font-medium text-ink-800">
          Message / notes
        </label>
        <textarea
          id={messageId}
          name="message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          className="mt-1.5 w-full rounded-md border border-ink-200 px-3.5 py-2.5 text-ink-900 placeholder:text-ink-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
          placeholder="Anything you'd like us to know before your visit"
        />
      </div>

      <Button type="submit" variant="accent" size="lg" className="w-full" disabled={submitting}>
        {submitting ? "Submitting..." : "Request Appointment"}
      </Button>
    </form>
  );
}
