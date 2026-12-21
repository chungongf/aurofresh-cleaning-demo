"use client";

import { FormEvent, ReactNode, useState } from "react";
import { ConfirmationCard } from "@/components/ConfirmationCard";
import { NEIGHBORHOODS, SERVICE_TYPES } from "@/lib/site";
import { isValidEmail, isValidPhone, required } from "@/lib/validation";

type FormState = {
  serviceType: string;
  propertySize: string;
  neighborhood: string;
  name: string;
  phone: string;
  email: string;
};

const initialState: FormState = {
  serviceType: "",
  propertySize: "",
  neighborhood: "",
  name: "",
  phone: "",
  email: "",
};

export function EstimateForm() {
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
    if (!required(form.serviceType)) next.serviceType = "Select a service type.";
    if (!required(form.propertySize)) next.propertySize = "Enter the property size or rooms.";
    if (!required(form.neighborhood)) next.neighborhood = "Select a neighborhood.";
    if (!required(form.name)) next.name = "Enter your name.";
    if (!isValidPhone(form.phone)) next.phone = "Enter a valid phone number.";
    if (!isValidEmail(form.email)) next.email = "Enter a valid email address.";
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
        title="Estimate request captured on this page"
        summary={[
          { label: "Service", value: form.serviceType },
          { label: "Property size / rooms", value: form.propertySize },
          { label: "Neighborhood", value: form.neighborhood },
          { label: "Name", value: form.name },
          { label: "Phone", value: form.phone },
          { label: "Email", value: form.email },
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
      <p className="text-xs font-semibold tracking-[0.16em] text-mint uppercase">
        Get a Free Estimate / Instant Booking Request
      </p>
      <h2 className="mt-2 font-heading text-2xl font-semibold text-navy">
        Tell us about your space
      </h2>
      <p className="mt-2 text-sm leading-6 text-body">
        This form stays on your device. It does not send a network request.
      </p>
      <div className="mt-5 grid gap-4">
        <Field label="Service Type" error={errors.serviceType}>
          <select
            className={inputClass}
            value={form.serviceType}
            onChange={(event) => update("serviceType", event.target.value)}
          >
            <option value="">Select a service</option>
            {SERVICE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Property Size / Rooms" error={errors.propertySize}>
          <input
            className={inputClass}
            value={form.propertySize}
            onChange={(event) => update("propertySize", event.target.value)}
            placeholder="e.g. 3 bed / 2 bath"
          />
        </Field>
        <Field label="Neighborhood" error={errors.neighborhood}>
          <select
            className={inputClass}
            value={form.neighborhood}
            onChange={(event) => update("neighborhood", event.target.value)}
          >
            <option value="">Select a neighborhood</option>
            {NEIGHBORHOODS.map((item) => (
              <option key={item.name} value={`${item.name} (${item.zip})`}>
                {item.name} ({item.zip})
              </option>
            ))}
          </select>
        </Field>
        <Field label="Name" error={errors.name}>
          <input
            className={inputClass}
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            autoComplete="name"
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Phone" error={errors.phone}>
            <input
              className={inputClass}
              value={form.phone}
              onChange={(event) => update("phone", event.target.value)}
              autoComplete="tel"
              inputMode="tel"
            />
          </Field>
          <Field label="Email" error={errors.email}>
            <input
              className={inputClass}
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              autoComplete="email"
              inputMode="email"
            />
          </Field>
        </div>
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-mint px-5 text-sm font-semibold text-white transition hover:bg-mint-dark"
        >
          Request Estimate
        </button>
      </div>
    </form>
  );
}

const inputClass =
  "min-h-12 w-full rounded-2xl border border-slate-200 bg-cloud px-4 text-sm text-navy outline-none transition focus:border-mint focus:bg-white";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block text-sm font-medium text-navy">
      {label}
      <div className="mt-1.5">{children}</div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </label>
  );
}
