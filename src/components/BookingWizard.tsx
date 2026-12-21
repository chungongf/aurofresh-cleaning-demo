"use client";

import { FormEvent, useMemo, useState } from "react";
import { ConfirmationCard } from "@/components/ConfirmationCard";
import { NEIGHBORHOODS, SERVICE_TYPES } from "@/lib/site";
import { isValidEmail, isValidPhone, required } from "@/lib/validation";

const ADD_ONS = [
  "Inside Fridge",
  "Inside Oven",
  "Interior Windows",
  "Baseboards",
] as const;

const FREQUENCIES = ["One-Time", "Weekly", "Bi-Weekly", "Monthly"] as const;
const TIME_WINDOWS = [
  "Morning (8–11)",
  "Midday (11–2)",
  "Afternoon (2–5)",
  "After hours (commercial)",
] as const;

type WizardState = {
  serviceType: string;
  propertySize: string;
  addOns: string[];
  frequency: string;
  date: string;
  timeWindow: string;
  neighborhood: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
};

const initialState: WizardState = {
  serviceType: "",
  propertySize: "",
  addOns: [],
  frequency: "",
  date: "",
  timeWindow: "",
  neighborhood: "",
  name: "",
  phone: "",
  email: "",
  notes: "",
};

export function BookingWizard() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<WizardState>(initialState);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const summary = useMemo(
    () => [
      { label: "Service", value: form.serviceType },
      { label: "Home / office size", value: form.propertySize },
      {
        label: "Add-ons",
        value: form.addOns.length ? form.addOns.join(", ") : "None selected",
      },
      { label: "Frequency", value: form.frequency },
      { label: "Preferred date", value: form.date },
      { label: "Time window", value: form.timeWindow },
      { label: "Neighborhood / ZIP", value: form.neighborhood },
      { label: "Name", value: form.name },
      { label: "Phone", value: form.phone },
      { label: "Email", value: form.email },
      { label: "Special notes", value: form.notes || "None" },
    ],
    [form],
  );

  function update<K extends keyof WizardState>(key: K, value: WizardState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function toggleAddOn(addOn: string) {
    setForm((current) => ({
      ...current,
      addOns: current.addOns.includes(addOn)
        ? current.addOns.filter((item) => item !== addOn)
        : [...current.addOns, addOn],
    }));
  }

  function validateStep(currentStep: number) {
    if (currentStep === 1) {
      if (!required(form.serviceType) || !required(form.propertySize)) {
        return "Choose a service category and enter the home or office size.";
      }
    }
    if (currentStep === 2) {
      if (
        !required(form.frequency) ||
        !required(form.date) ||
        !required(form.timeWindow) ||
        !required(form.neighborhood)
      ) {
        return "Choose a frequency, date, time window, and Orlando neighborhood.";
      }
    }
    if (currentStep === 3) {
      if (!required(form.name) || !isValidPhone(form.phone) || !isValidEmail(form.email)) {
        return "Enter a name, valid phone number, and valid email address.";
      }
    }
    return "";
  }

  function goNext() {
    const message = validateStep(step);
    if (message) {
      setError(message);
      return;
    }
    setError("");
    setStep((current) => Math.min(3, current + 1));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < 3) {
      goNext();
      return;
    }
    const message = validateStep(3);
    if (message) {
      setError(message);
      return;
    }
    setError("");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <ConfirmationCard
        title="Booking request summary"
        summary={summary}
      />
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
      noValidate
    >
      <ol className="grid gap-3 sm:grid-cols-3">
        {["Service & space", "Date & plan", "Contact details"].map((label, index) => {
          const number = index + 1;
          const active = step === number;
          return (
            <li
              key={label}
              className={`rounded-2xl px-4 py-3 text-sm font-semibold ${
                active ? "bg-mint text-white" : "bg-cloud text-navy"
              }`}
            >
              Step {number}: {label}
            </li>
          );
        })}
      </ol>

      {step === 1 ? (
        <div className="mt-6 grid gap-5">
          <fieldset>
            <legend className="text-sm font-medium text-navy">Service Category</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {SERVICE_TYPES.map((type) => (
                <label
                  key={type}
                  className={`flex min-h-12 cursor-pointer items-center rounded-2xl border px-4 text-sm font-medium ${
                    form.serviceType === type
                      ? "border-mint bg-teal-50 text-navy"
                      : "border-slate-200 bg-cloud text-navy"
                  }`}
                >
                  <input
                    type="radio"
                    name="serviceType"
                    className="mr-3 accent-mint"
                    checked={form.serviceType === type}
                    onChange={() => update("serviceType", type)}
                  />
                  {type}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="block text-sm font-medium text-navy">
            Home / Office Size
            <input
              className={inputClass}
              value={form.propertySize}
              onChange={(event) => update("propertySize", event.target.value)}
              placeholder="e.g. 2,000 sq ft or 8 offices"
            />
          </label>
          <fieldset>
            <legend className="text-sm font-medium text-navy">Add-ons</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {ADD_ONS.map((addOn) => (
                <label
                  key={addOn}
                  className="flex min-h-12 cursor-pointer items-center rounded-2xl border border-slate-200 bg-cloud px-4 text-sm font-medium text-navy"
                >
                  <input
                    type="checkbox"
                    className="mr-3 accent-mint"
                    checked={form.addOns.includes(addOn)}
                    onChange={() => toggleAddOn(addOn)}
                  />
                  {addOn}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="mt-6 grid gap-5">
          <fieldset>
            <legend className="text-sm font-medium text-navy">Frequency</legend>
            <p className="mt-1 text-xs text-body">
              Sample frequency options — to be confirmed with the business.
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {FREQUENCIES.map((frequency) => (
                <label
                  key={frequency}
                  className={`flex min-h-12 cursor-pointer items-center rounded-2xl border px-4 text-sm font-medium ${
                    form.frequency === frequency
                      ? "border-mint bg-teal-50 text-navy"
                      : "border-slate-200 bg-cloud text-navy"
                  }`}
                >
                  <input
                    type="radio"
                    name="frequency"
                    className="mr-3 accent-mint"
                    checked={form.frequency === frequency}
                    onChange={() => update("frequency", frequency)}
                  />
                  {frequency}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-navy">
              Preferred Date
              <input
                type="date"
                className={inputClass}
                value={form.date}
                onChange={(event) => update("date", event.target.value)}
              />
            </label>
            <label className="block text-sm font-medium text-navy">
              Time Window
              <select
                className={inputClass}
                value={form.timeWindow}
                onChange={(event) => update("timeWindow", event.target.value)}
              >
                <option value="">Select a window</option>
                {TIME_WINDOWS.map((window) => (
                  <option key={window} value={window}>
                    {window}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="block text-sm font-medium text-navy">
            Orlando Neighborhood / ZIP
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
          </label>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="mt-6 grid gap-4">
          <label className="block text-sm font-medium text-navy">
            Name
            <input
              className={inputClass}
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
              autoComplete="name"
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-navy">
              Phone
              <input
                className={inputClass}
                value={form.phone}
                onChange={(event) => update("phone", event.target.value)}
                autoComplete="tel"
                inputMode="tel"
              />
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
            </label>
          </div>
          <label className="block text-sm font-medium text-navy">
            Special Notes
            <textarea
              className={`${inputClass} min-h-28 py-3`}
              value={form.notes}
              onChange={(event) => update("notes", event.target.value)}
            />
          </label>
        </div>
      ) : null}

      {error ? <p className="mt-4 text-sm text-rose-600">{error}</p> : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={() => {
            setError("");
            setStep((current) => Math.max(1, current - 1));
          }}
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-200 px-5 text-sm font-semibold text-navy disabled:opacity-40"
          disabled={step === 1}
        >
          Back
        </button>
        {step < 3 ? (
          <button
            key="continue"
            type="button"
            onClick={goNext}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-mint px-5 text-sm font-semibold text-white hover:bg-mint-dark"
          >
            Continue
          </button>
        ) : (
          <button
            key="submit"
            type="submit"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-mint px-5 text-sm font-semibold text-white hover:bg-mint-dark"
          >
            Review Booking Summary
          </button>
        )}
      </div>
    </form>
  );
}

const inputClass =
  "mt-1.5 min-h-12 w-full rounded-2xl border border-slate-200 bg-cloud px-4 text-sm text-navy outline-none transition focus:border-mint focus:bg-white";
