"use client";

import { useActionState, useEffect, useRef } from "react";
import {
  subscribeNewsletter,
  type NewsletterState,
} from "@/app/actions/newsletter";

const initialState: NewsletterState = {
  status: "idle",
  message: "",
};

export function NewsletterForm() {
  const [state, formAction, isPending] = useActionState(
    subscribeNewsletter,
    initialState
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  return (
    <form ref={formRef} action={formAction} className="mt-4">
      <label
        htmlFor="newsletter-email"
        className="block text-[11px] font-medium text-secondary"
      >
        E-mail
      </label>

      <div className="mt-1.5 flex gap-2">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          disabled={isPending}
          placeholder="seunome@exemplo.com"
          className="w-full border border-line-medium bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted focus:border-brand focus:outline-none disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={isPending}
          className="shrink-0 cursor-pointer bg-foreground px-4 py-2 text-xs font-medium text-inverse transition-colors hover:bg-brand disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Enviando..." : "Assinar"}
        </button>
      </div>

      {state.message && (
        <p
          role="status"
          className={`mt-2 text-xs ${
            state.status === "success" ? "text-foreground" : "text-brand"
          }`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}