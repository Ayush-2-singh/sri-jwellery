"use client";

import { useActionState } from "react";
import { login, type LoginState } from "../actions";

const initialState: LoginState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <form action={formAction} className="mt-8 space-y-4">
      <div>
        <label
          htmlFor="password"
          className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted"
        >
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          autoFocus
          className="mt-2 w-full rounded-card border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none transition-colors focus:border-teal-900"
        />
      </div>

      {state.error && (
        <p role="alert" className="text-[13px] text-sindoor">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-card bg-teal-900 px-5 py-3.5 text-[13px] font-medium tracking-wide text-ivory transition-colors hover:bg-teal-700 disabled:opacity-60"
      >
        {pending ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}
