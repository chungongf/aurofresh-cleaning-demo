"use client";

import { FormEvent, useState } from "react";
import { ConfirmationCard } from "@/components/ConfirmationCard";
import { isValidEmail, isValidPhone, required } from "@/lib/validation";

type FormState = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {},
  );
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function validate() {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!required(form.name)) next.name = "Enter your name.";
    if (!isValidPhone(form.phone)) next.phone = "Enter a valid phone number.";
    if (!isValidEmail(form.email)) next.email = "Enter a valid email address.";
    if (!required(form.message)) next.message = "Tell us what you need.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <ConfirmationCard
        title="Inquiry captured on this page"
        summary={[
          { label: "Name", value: form.name },
          { label: "Phone", value: form.phone },
          { label: "Email", value: form.email },
          { label: "Message / service needed", value: form.message },
        ]}
      />
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      noValidate
    >
      <h2 className="font-heading text-2xl font-semibold text-navy">
        Send an inquiry
      </h2>
      <p className="mt-2 text-sm leading-6 text-body">
        Four fields, client-side only. This demonstration form does not post to a
        server.
      </p>
      <div className="mt-5 grid gap-4">
        <label className="block text-sm font-medium text-navy">
          Name
          <input
            className={inputClass}
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            autoComplete="name"
          />
          {errors.name ? <p className="mt-1 text-xs text-rose-600">{errors.name}</p> : null}
        </label>
        <label className="block text-sm font-medium text-navy">
          Phone
          <input
            className={inputClass}
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
            autoComplete="tel"
            inputMode="tel"
          />
          {errors.phone ? <p className="mt-1 text-xs text-rose-600">{errors.phone}</p> : null}
        </label>
        <label className="block text-sm font-medium text-navy">
          Email
          <input
            className={inputClass}
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            autoComplete="email"
            inputMode="email"
          />
          {errors.email ? <p className="mt-1 text-xs text-rose-600">{errors.email}</p> : null}
        </label>
        <label className="block text-sm font-medium text-navy">
          Message / Service Needed
          <textarea
            className={`${inputClass} min-h-32 py-3`}
            value={form.message}
            onChange={(event) => update("message", event.target.value)}
          />
          {errors.message ? (
            <p className="mt-1 text-xs text-rose-600">{errors.message}</p>
          ) : null}
        </label>
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-mint px-5 text-sm font-semibold text-white transition hover:bg-mint-dark"
        >
          Submit Inquiry
        </button>
      </div>
    </form>
  );
}

const inputClass =
  "mt-1.5 min-h-12 w-full rounded-2xl border border-slate-200 bg-cloud px-4 text-sm text-navy outline-none transition focus:border-mint focus:bg-white";
