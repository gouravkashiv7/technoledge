"use client";

import { track } from "@vercel/analytics";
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
import { controlClass, Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  type EnquiryField,
  type EnquiryTopic,
  enquiryLimits,
  enquiryTopics,
  maxCvBytes,
} from "@/lib/enquiry";
import { site } from "@/lib/site";
import { type EnquiryState, submitEnquiry } from "../actions";

const labelClass = "block text-sm font-medium text-heading";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-sm text-danger">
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
      <label htmlFor={name} className={labelClass}>
        {label}
      </label>
      <Input
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="file:mr-3 file:h-full file:font-medium file:text-link"
        {...props}
      />
      <FieldError id={`${name}-error`} message={error} />
    </div>
  );
}

const REPLY_TIMEOUT_MS = 30_000;

/** Always gives an answer, even if a browser extension blocks the spam check. */
async function send(
  previous: EnquiryState,
  form: FormData,
): Promise<EnquiryState> {
  let timer: number | undefined;
  try {
    return await Promise.race([
      submitEnquiry(previous, form),
      new Promise<never>((_, reject) => {
        timer = window.setTimeout(reject, REPLY_TIMEOUT_MS);
      }),
    ]);
  } catch {
    return {
      status: "error",
      message: `We couldn't send your message. If you use an ad blocker, turn it off for this page and try again. You can also email ${site.email} or call ${site.phone.label}.`,
    };
  } finally {
    window.clearTimeout(timer);
  }
}

export default function EnquiryForm({
  defaultTopic = "general",
  defaultMessage,
}: {
  defaultTopic?: EnquiryTopic;
  defaultMessage?: string;
}) {
  const [state, action, pending] = useActionState(send, {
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

  // Counts enquiries by topic. No personal details are included.
  useEffect(() => {
    if (state.status === "sent") track("Enquiry sent", { topic });
  }, [state.status, topic]);

  if (state.status === "sent") {
    return (
      <div ref={sentRef} tabIndex={-1} className="py-10 outline-none">
        <h3 className="text-sub">Thank you for your message</h3>
        <p className="mt-2">Our team will reply to you by email.</p>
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
        <label htmlFor="topic" className={labelClass}>
          Topic
        </label>
        <select
          id="topic"
          name="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          aria-invalid={Boolean(errors.topic)}
          aria-describedby={errors.topic ? "topic-error" : undefined}
          className={`${controlClass} h-12`}
        >
          {enquiryTopics.map(({ value, label }) => (
            <option key={value} value={value}>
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
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <Textarea
          id="message"
          name="message"
          defaultValue={defaultMessage}
          required
          minLength={10}
          maxLength={enquiryLimits.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        <FieldError id="message-error" message={errors.message} />
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] size-px">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {state.message && (
        <p
          role="alert"
          className="rounded-control border border-danger bg-danger-surface p-4 text-sm text-heading"
        >
          {state.message}
        </p>
      )}
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Sending…" : "Send enquiry"}
      </Button>
      <p className="text-sm">
        See our{" "}
        <Link
          href="/privacy"
          className="text-link underline underline-offset-4"
        >
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
