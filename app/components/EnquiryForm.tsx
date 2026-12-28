"use client";

import Link from "next/link";
import {
  type ComponentProps,
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  type EnquiryField,
  type EnquiryTopic,
  enquiryLimits,
  enquiryTopics,
  maxCvBytes,
} from "@/lib/enquiry";
import { submitEnquiry } from "../actions";

const controlClass =
  "bg-surface/50 border-accent/20 focus:ring-accent focus:border-accent transition-all duration-300";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-sm text-red-600 dark:text-red-400">
      {message}
    </p>
  );
}

function TextField({
  name,
  label,
  error,
  ...props
}: ComponentProps<"input"> & {
  name: EnquiryField;
  label: string;
  error?: string;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="text-sm font-medium text-text-secondary">
        {label}
      </label>
      <Input
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`${controlClass} h-12 file:mr-3 file:h-full`}
        {...props}
      />
      <FieldError id={`${name}-error`} message={error} />
    </div>
  );
}

export default function EnquiryForm({
  defaultTopic = "general",
}: {
  defaultTopic?: EnquiryTopic;
}) {
  const [state, action, pending] = useActionState(submitEnquiry, {
    status: "idle",
  });
  const [topic, setTopic] = useState<string>(defaultTopic);
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "sent") sentRef.current?.focus();
    if (state.errors)
      formRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
  }, [state]);

  if (state.status === "sent") {
    return (
      <div
        ref={sentRef}
        tabIndex={-1}
        className="text-center py-16 outline-none"
      >
        <span
          aria-hidden="true"
          className="material-icons-round text-6xl! text-accent"
        >
          check_circle
        </span>
        <h3 className="text-2xl font-bold text-text-primary mt-4">
          Thank you for your message
        </h3>
        <p className="text-text-secondary mt-2">
          Our team will reply to you by email.
        </p>
      </div>
    );
  }

  const { errors = {} } = state;

  return (
    <form
      ref={formRef}
      action={action}
      onSubmit={(event) => {
        // Submitting by hand stops React from clearing the form after an error.
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => action(data));
      }}
      className="space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField
          name="firstName"
          label="First name"
          autoComplete="given-name"
          required
          maxLength={enquiryLimits.name}
          error={errors.firstName}
        />
        <TextField
          name="lastName"
          label="Last name"
          autoComplete="family-name"
          required
          maxLength={enquiryLimits.name}
          error={errors.lastName}
        />
        <TextField
          name="email"
          label="Email address"
          type="email"
          autoComplete="email"
          required
          maxLength={enquiryLimits.email}
          error={errors.email}
        />
        <TextField
          name="phone"
          label="Phone (optional)"
          type="tel"
          autoComplete="tel"
          maxLength={enquiryLimits.phone}
          error={errors.phone}
        />
      </div>
      <div className="space-y-2">
        <label
          htmlFor="topic"
          className="text-sm font-medium text-text-secondary"
        >
          Topic
        </label>
        <select
          id="topic"
          name="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          aria-invalid={Boolean(errors.topic)}
          aria-describedby={errors.topic ? "topic-error" : undefined}
          className={`${controlClass} h-12 w-full rounded-md border px-3 text-text-primary`}
        >
          {enquiryTopics.map(({ value, label }) => (
            <option
              key={value}
              value={value}
              className="bg-surface text-text-primary"
            >
              {label}
            </option>
          ))}
        </select>
        <FieldError id="topic-error" message={errors.topic} />
      </div>
      {topic === "job-application" && (
        <TextField
          name="cv"
          label="CV (optional, PDF or Word, up to 3 MB)"
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={({ currentTarget }) => {
            const tooLarge = (currentTarget.files?.[0]?.size ?? 0) > maxCvBytes;
            currentTarget.setCustomValidity(
              tooLarge ? "Choose a file under 3 MB." : "",
            );
          }}
          error={errors.cv}
        />
      )}
      <div className="space-y-2">
        <label
          htmlFor="message"
          className="text-sm font-medium text-text-secondary"
        >
          Message
        </label>
        <Textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={enquiryLimits.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${controlClass} min-h-30`}
        />
        <FieldError id="message-error" message={errors.message} />
      </div>
      <div aria-hidden="true" className="absolute -left-2500 w-px h-px">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {state.message && (
        <p
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-text-primary"
        >
          {state.message}
        </p>
      )}
      <Button
        type="submit"
        size="lg"
        disabled={pending}
        className="w-full h-14 bg-accent hover:bg-accent-dark text-text-inverse font-bold rounded-xl shadow-glow"
      >
        {pending ? "Sending…" : "Send Message"}
      </Button>
      <p className="text-xs text-text-muted text-center">
        See our{" "}
        <Link href="/privacy" className="underline hover:text-accent">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
