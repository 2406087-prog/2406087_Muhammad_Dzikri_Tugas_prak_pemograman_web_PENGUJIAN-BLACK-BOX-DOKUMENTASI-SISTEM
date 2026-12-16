import type { ReactNode } from "react";

const HIGHLIGHTS = [
  { emoji: "🍚", label: "Beras" },
  { emoji: "🛢️", label: "Minyak" },
  { emoji: "🥚", label: "Endog" },
  { emoji: "🌾", label: "Terigu" },
];

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950">
      {/* Latar belakang foto asli Marc Marquez (GP Spanyol 2026, Wikimedia Commons) */}
      <div
        className="absolute inset-0 bg-cover"
        style={{
          backgroundImage: "url('/images/marc-marquez.jpg')",
          backgroundPosition: "center 28%",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-950/75 to-slate-950/35"
        aria-hidden="true"
      />
      <div
        className="absolute -left-24 top-8 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-amber-400/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center gap-10 px-4 py-10 lg:flex-row lg:justify-between lg:gap-14">
        <section className="animate-fade-up max-w-xl text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-emerald-300">
            <span className="animate-pulse-ring h-2 w-2 rounded-full bg-emerald-400" />
            Harga pasar diperbarui setiap 40 detik
          </span>

          <h1 className="mt-5 text-4xl font-black leading-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
            Dzikri{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-lime-300 to-amber-300 bg-clip-text text-transparent">
              Market
            </span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-200/90 sm:text-lg">
            Pantau harga pokok empat kebutuhan dapur Indonesia — beras, minyak
            goreng, endog, dan tepung terigu — lalu hitung total belanja Anda
            dengan kalkulator harga yang selalu mengikuti pasar.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-2.5 lg:justify-start">
            {HIGHLIGHTS.map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-sm font-semibold text-white backdrop-blur-md"
              >
                <span aria-hidden="true">{item.emoji}</span>
                {item.label}
              </span>
            ))}
          </div>
        </section>

        <section className="animate-fade-up-delay w-full max-w-md">{children}</section>
      </div>

      <p className="absolute bottom-3 left-0 right-0 z-10 text-center text-[11px] text-white/55">
        Dzikri Market · Praktikum Pemrograman Web · Foto latar: Marc Márquez, GP
        Spanyol 2026 · Denkmit / Wikimedia Commons (CC BY-SA 4.0)
      </p>
    </main>
  );
}
