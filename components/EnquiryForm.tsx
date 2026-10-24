"use client";

import { FormEvent, useState } from "react";
import { ArrowIcon, CheckIcon } from "./Icons";

type Variant = "general" | "amc";
type Status = "idle" | "sending" | "success" | "error";

export function EnquiryForm({ variant = "general" }: { variant?: Variant }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const isAmc = variant === "amc";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type: variant }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("success");
      setMessage("Enquiry sent. We will get back to you shortly.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error
          ? err.message
          : "Could not send your enquiry. Please try WhatsApp or call us.",
      );
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {/* Honeypot for basic spam protection */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${variant}-name`} className="label">
            Full name *
          </label>
          <input
            id={`${variant}-name`}
            name="name"
            required
            autoComplete="name"
            className="input"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor={`${variant}-company`} className="label">
            Company name *
          </label>
          <input
            id={`${variant}-company`}
            name="company"
            required
            autoComplete="organization"
            className="input"
            placeholder="Your company"
          />
        </div>
        <div>
          <label htmlFor={`${variant}-phone`} className="label">
            Contact number *
          </label>
          <input
            id={`${variant}-phone`}
            name="phone"
            type="tel"
            required
            pattern="[0-9+()\-\s]{8,16}"
            autoComplete="tel"
            className="input"
            placeholder="+91 ..."
          />
        </div>
        <div>
          <label htmlFor={`${variant}-email`} className="label">
            Email *
          </label>
          <input
            id={`${variant}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            className="input"
            placeholder="you@company.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${variant}-machine`} className="label">
          Machine / equipment information
        </label>
        <input
          id={`${variant}-machine`}
          name="machine"
          className="input"
          placeholder="e.g. Injection moulding machine, make / model, PLC brand"
        />
      </div>

      <div>
        <label htmlFor={`${variant}-message`} className="label">
          {isAmc ? "Plant details and AMC requirement *" : "Description of problem / requirement *"}
        </label>
        <textarea
          id={`${variant}-message`}
          name="message"
          required
          rows={5}
          className="input resize-y"
          placeholder={
            isAmc
              ? "Number of machines, type of equipment, preferred visit frequency..."
              : "Describe the problem or what you want to achieve..."
          }
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending..." : isAmc ? "Enquire about AMC" : "Submit Enquiry"}
        {status !== "sending" && <ArrowIcon />}
      </button>

      <div role="status" aria-live="polite">
        {message && (
          <p
            className={`drop-in flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold ${
              status === "success"
                ? "bg-leaf-light text-leaf-dark"
                : "bg-red-50 text-red-700"
            }`}
          >
            {status === "success" && (
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf text-white">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
            )}
            {message}
          </p>
        )}
      </div>
    </form>
  );
}
