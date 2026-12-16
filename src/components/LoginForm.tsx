"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction } from "@/actions/auth";

export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(loginAction, undefined);

  return (
    <div className="rounded-3xl border border-white/15 bg-slate-900/75 p-7 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-lime-500 text-xl font-black text-slate-950">
          D
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Masuk ke Dzikri Market</h2>
          <p className="text-sm text-slate-300">Gunakan akun yang sudah terdaftar.</p>
        </div>
      </div>

      {state?.error && (
        <div
          role="alert"
          data-testid="form-error"
          className="mb-4 rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-3 text-sm font-medium text-red-200"
        >
          {state.error}
        </div>
      )}

      <form action={formAction} className="space-y-4">
        <div>
          <label
            htmlFor="username"
            className="mb-1.5 block text-sm font-semibold text-slate-200"
          >
            Username
          </label>
          <input
            type="text"
            id="username"
            name="username"
            required
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="contoh: m.dzikri"
            data-testid="login-username"
            className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-white placeholder-slate-400 outline-none transition focus:border-emerald-400 focus:bg-white/15 focus:ring-2 focus:ring-emerald-400/40"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1.5 block text-sm font-semibold text-slate-200"
          >
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            required
            autoComplete="current-password"
            placeholder="••••••"
            data-testid="login-password"
            className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-white placeholder-slate-400 outline-none transition focus:border-emerald-400 focus:bg-white/15 focus:ring-2 focus:ring-emerald-400/40"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          data-testid="login-submit"
          className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-emerald-500 to-lime-500 py-2.5 font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:from-emerald-400 hover:to-lime-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Memeriksa..." : "Masuk ke Dashboard"}
        </button>
      </form>

      <div className="mt-5 rounded-xl border border-amber-300/25 bg-amber-300/10 px-4 py-3 text-xs text-amber-100/90">
        <p className="font-semibold text-amber-200">Akun demo</p>
        <p className="mt-0.5">
          Username:{" "}
          <span className="font-mono font-semibold">m.dzikri</span> · Password:{" "}
          <span className="font-mono font-semibold">dzikri23</span>
        </p>
      </div>

      <div className="mt-6 text-center text-sm text-slate-300">
        Belum punya akun?{" "}
        <Link
          href="/register"
          data-testid="link-register"
          className="font-semibold text-emerald-300 underline-offset-4 transition hover:text-emerald-200 hover:underline"
        >
          Daftar Akun Baru
        </Link>
      </div>
    </div>
  );
}
