"use client";

import { useActionState } from "react";
import Link from "next/link";
import { registerAction } from "@/actions/auth";

export default function RegisterForm() {
  const [state, formAction, isPending] = useActionState(registerAction, undefined);

  return (
    <div className="rounded-3xl border border-white/15 bg-slate-900/75 p-7 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-emerald-400 text-xl font-black text-slate-950">
          +
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Daftar Akun Baru</h2>
          <p className="text-sm text-slate-300">Buat akun untuk mengakses dashboard Dzikri Market.</p>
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
            htmlFor="name"
            className="mb-1.5 block text-sm font-semibold text-slate-200"
          >
            Nama Lengkap
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder="Contoh: Muhammad Dzikri"
            data-testid="register-name"
            className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-white placeholder-slate-400 outline-none transition focus:border-emerald-400 focus:bg-white/15 focus:ring-2 focus:ring-emerald-400/40"
          />
        </div>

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
            placeholder="Contoh: dzikri.baru"
            data-testid="register-username"
            className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-white placeholder-slate-400 outline-none transition focus:border-emerald-400 focus:bg-white/15 focus:ring-2 focus:ring-emerald-400/40"
          />
          <p className="mt-1.5 text-xs text-slate-400">
            Minimal 3 karakter. Gunakan huruf, angka, titik, atau garis bawah.
          </p>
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
            autoComplete="new-password"
            placeholder="Minimal 6 karakter"
            data-testid="register-password"
            className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-white placeholder-slate-400 outline-none transition focus:border-emerald-400 focus:bg-white/15 focus:ring-2 focus:ring-emerald-400/40"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          data-testid="register-submit"
          className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-emerald-500 to-lime-500 py-2.5 font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:from-emerald-400 hover:to-lime-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Menyimpan..." : "Daftar Sekarang"}
        </button>
      </form>

      <div className="mt-6 text-center text-sm text-slate-300">
        Sudah punya akun?{" "}
        <Link
          href="/login"
          data-testid="link-login"
          className="font-semibold text-emerald-300 underline-offset-4 transition hover:text-emerald-200 hover:underline"
        >
          Login di sini
        </Link>
      </div>
    </div>
  );
}
