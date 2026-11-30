"use client";

import * as React from "react";
import { Loader2, Send } from "lucide-react";
import {
  sendContactMessage,
  type ContactActionState,
} from "@/app/contact/actions";
import { cn } from "@/lib/utils";

const INITIAL_STATE: ContactActionState = {
  status: "idle",
  message: "",
};

const inputClass =
  "w-full rounded-[6px] border border-border bg-background px-3 py-2 font-sans text-[14px] text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50";

export function ContactForm() {
  const [state, formAction, isPending] = React.useActionState(
    sendContactMessage,
    INITIAL_STATE
  );
  const formRef = React.useRef<HTMLFormElement>(null);
  const loadedAtRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (loadedAtRef.current) {
      loadedAtRef.current.value = String(Date.now());
    }
  }, []);

  React.useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
      if (loadedAtRef.current) {
        loadedAtRef.current.value = String(Date.now());
      }
    }
  }, [state.status]);

  return (
    <form ref={formRef} action={formAction} className="flex flex-col gap-5" noValidate>
      {/* Honeypot & timestamp for spam protection */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <input ref={loadedAtRef} type="hidden" name="formLoadedAt" defaultValue="" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-name"
            className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            disabled={isPending}
            placeholder="Your name"
            className={cn(
              inputClass,
              state.fieldErrors?.name && "border-destructive"
            )}
          />
          {state.fieldErrors?.name && (
            <span className="font-mono text-[11px] text-destructive">
              {state.fieldErrors.name}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-email"
            className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            disabled={isPending}
            placeholder="you@example.com"
            className={cn(
              inputClass,
              state.fieldErrors?.email && "border-destructive"
            )}
          />
          {state.fieldErrors?.email && (
            <span className="font-mono text-[11px] text-destructive">
              {state.fieldErrors.email}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-subject"
          className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          disabled={isPending}
          placeholder="What's this about?"
          className={cn(
            inputClass,
            state.fieldErrors?.subject && "border-destructive"
          )}
        />
        {state.fieldErrors?.subject && (
          <span className="font-mono text-[11px] text-destructive">
            {state.fieldErrors.subject}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-message"
          className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          disabled={isPending}
          placeholder="Tell me about your project or idea..."
          className={cn(
            inputClass,
            "resize-y",
            state.fieldErrors?.message && "border-destructive"
          )}
        />
        {state.fieldErrors?.message && (
          <span className="font-mono text-[11px] text-destructive">
            {state.fieldErrors.message}
          </span>
        )}
      </div>

      {state.status !== "idle" && state.message && (
        <div
          role="status"
          className={cn(
            "rounded-[6px] border px-3 py-2 font-sans text-[13px]",
            state.status === "success"
              ? "border-border bg-muted/40 text-foreground"
              : "border-destructive/50 bg-destructive/10 text-destructive"
          )}
        >
          {state.message}
        </div>
      )}

      <div>
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-[6px] border border-border bg-foreground px-5 font-sans text-[13px] font-medium text-background transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50"
        >
          {isPending ? (
            <>
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="size-3.5" aria-hidden="true" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
