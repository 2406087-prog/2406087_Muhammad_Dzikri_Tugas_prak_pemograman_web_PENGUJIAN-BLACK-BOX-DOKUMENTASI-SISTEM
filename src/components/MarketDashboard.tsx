"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { logoutAction } from "@/actions/auth";
import {
  formatPercent,
  formatQuantity,
  formatRupiah,
  formatWaktu,
} from "@/lib/format";
import type { CommodityId, MarketSnapshot } from "@/lib/market";
import type { SessionUser } from "@/lib/session";

type QtyState = Record<CommodityId, string>;

const EMPTY_QTY: QtyState = { beras: "", minyak: "", endog: "", terigu: "" };

function parseQty(raw: string): number {
  const value = Number(raw.replace(",", "."));
  return Number.isFinite(value) && value > 0 ? value : 0;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export default function MarketDashboard({
  user,
  initialSnapshot,
}: {
  user: SessionUser;
  initialSnapshot: MarketSnapshot;
}) {
  const [snapshot, setSnapshot] = useState<MarketSnapshot>(initialSnapshot);
  const [now, setNow] = useState(0);
  const [qty, setQty] = useState<QtyState>(EMPTY_QTY);
  const [syncError, setSyncError] = useState(false);
  const fetchingRef = useRef(false);

  // Jam untuk hitung mundur baru aktif setelah komponen terpasang di browser.
  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const nextUpdateMs = new Date(snapshot.nextUpdateAt).getTime();

  // Ambil harga baru tepat saat jendela 40 detik berganti.
  useEffect(() => {
    if (!now || now < nextUpdateMs || fetchingRef.current) return;

    fetchingRef.current = true;
    fetch("/api/prices", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Gagal memuat harga");
        return res.json() as Promise<MarketSnapshot>;
      })
      .then((data) => {
        setSnapshot(data);
        setSyncError(false);
      })
      .catch(() => setSyncError(true))
      .finally(() => {
        fetchingRef.current = false;
      });
  }, [now, nextUpdateMs]);

  const secondsLeft = now
    ? Math.max(0, Math.ceil((nextUpdateMs - now) / 1000))
    : null;
  const countdownText =
    secondsLeft === null
      ? "--:--"
      : `${String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:${String(
          secondsLeft % 60
        ).padStart(2, "0")}`;
  const progress = now
    ? clamp(1 - (nextUpdateMs - now) / snapshot.intervalMs, 0, 1) * 100
    : 0;

  const rows = useMemo(
    () =>
      snapshot.items.map((item) => {
        const amount = parseQty(qty[item.id]);
        return { item, amount, subtotal: Math.round(amount * item.price) };
      }),
    [snapshot, qty]
  );

  const totalItems = rows.reduce((sum, row) => sum + row.amount, 0);
  const grandTotal = rows.reduce((sum, row) => sum + row.subtotal, 0);
  const filledRows = rows.filter((row) => row.amount > 0);

  function setQuantity(id: CommodityId, value: string) {
    setQty((prev) => ({ ...prev, [id]: value }));
  }

  function adjustQuantity(id: CommodityId, delta: number) {
    setQty((prev) => {
      const next = Math.max(0, Math.round((parseQty(prev[id]) + delta) * 4) / 4);
      return { ...prev, [id]: next === 0 ? "" : String(next) };
    });
  }

  function addFraction(id: CommodityId, fraction: number) {
    setQty((prev) => {
      const next = Math.max(0, Math.round((parseQty(prev[id]) + fraction) * 4) / 4);
      return { ...prev, [id]: next === 0 ? "" : String(next) };
    });
  }

  function resetCalculator() {
    setQty(EMPTY_QTY);
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.18),transparent_45%),radial-gradient(circle_at_top_right,rgba(245,158,11,0.12),transparent_40%)]"
        aria-hidden="true"
      />

      <header className="relative z-10 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-lime-500 text-lg font-black text-slate-950">
              D
            </div>
            <div>
              <p className="text-base font-black leading-tight text-white">
                Dzikri Market
              </p>
              <p className="text-[11px] text-slate-400">Harga Pasar Sembako</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p data-testid="user-name" className="text-sm font-semibold text-white">
                {user.name}
              </p>
              <p className="text-xs text-slate-400">
                @{user.username} · {user.role}
              </p>
            </div>
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-lime-500 font-bold text-slate-950"
              aria-hidden="true"
            >
              {user.name.charAt(0).toUpperCase()}
            </div>
            <form action={logoutAction}>
              <button
                type="submit"
                data-testid="logout-button"
                className="cursor-pointer rounded-xl border border-red-400/30 bg-red-500/15 px-4 py-2 text-sm font-semibold text-red-200 transition hover:bg-red-500/25"
              >
                Keluar
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
        <section className="animate-fade-up flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
              Dashboard Harga Pasar
            </p>
            <h1 className="mt-2 text-2xl font-black text-white sm:text-3xl">
              Selamat datang, {user.name}! 👋
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
              Harga pokok empat kebutuhan dapur mengikuti pasar Indonesia dan
              diperbarui otomatis setiap 40 detik. Masukkan jumlah barang di
              kalkulator untuk melihat total belanja Anda.
            </p>
            <p className="mt-3 text-xs text-slate-400">
              Login terakhir: {formatWaktu(user.loginAt)} · Akun: @{user.username}{" "}
              ({user.role})
            </p>
          </div>

          <div className="w-full max-w-xs rounded-2xl border border-emerald-400/25 bg-emerald-400/10 px-5 py-4">
            <div className="flex items-center gap-3">
              <span
                className={`h-3 w-3 shrink-0 rounded-full ${
                  syncError ? "bg-red-400" : "animate-pulse-ring bg-emerald-400"
                }`}
              />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-200/80">
                  {syncError ? "Gagal sinkronisasi" : "Pembaruan harga berikutnya"}
                </p>
                <p
                  data-testid="countdown"
                  className="font-mono text-2xl font-bold leading-tight text-white"
                >
                  {countdownText}
                </p>
              </div>
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-900/70">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-300 transition-all duration-1000"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-[11px] text-slate-300">
              Diperbarui: {formatWaktu(snapshot.updatedAt)}
            </p>
          </div>
        </section>

        <section aria-labelledby="harga-title">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="harga-title"
                className="text-lg font-bold text-white sm:text-xl"
              >
                Harga Pasar Sembako Saat Ini
              </h2>
              <p className="text-sm text-slate-400">
                Harga naik atau turun mengikuti simulasi pasar setiap 40 detik.
              </p>
            </div>
            {syncError && (
              <span
                data-testid="sync-error"
                className="rounded-full border border-red-400/40 bg-red-500/15 px-3 py-1 text-xs font-semibold text-red-200"
              >
                Koneksi harga terputus, mencoba lagi…
              </span>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {snapshot.items.map((item) => {
              const isUp = item.direction === "up";
              const isDown = item.direction === "down";
              const badgeClass = isUp
                ? "border-rose-400/30 bg-rose-500/15 text-rose-300"
                : isDown
                  ? "border-emerald-400/30 bg-emerald-500/15 text-emerald-300"
                  : "border-slate-400/30 bg-slate-500/15 text-slate-300";
              const position =
                ((item.price - item.minPrice) /
                  (item.maxPrice - item.minPrice)) *
                100;

              return (
                <article
                  key={item.id}
                  data-testid={`card-${item.id}`}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-emerald-400/30 hover:bg-white/[0.07]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900/70 text-2xl">
                      <span aria-hidden="true">{item.emoji}</span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold ${badgeClass}`}
                    >
                      {isUp ? "▲ Naik" : isDown ? "▼ Turun" : "● Tetap"}
                      {item.change !== 0 && (
                        <span>
                          {isUp ? "+" : "−"}
                          {formatRupiah(Math.abs(item.change))}
                        </span>
                      )}
                    </span>
                  </div>

                  <h3 className="mt-4 text-sm font-semibold text-slate-200">
                    {item.name}
                  </h3>
                  <p
                    data-testid={`price-${item.id}`}
                    className="mt-1 text-2xl font-black tracking-tight text-white"
                  >
                    {formatRupiah(item.price)}
                  </p>
                  <p className="text-xs text-slate-400">
                    per {item.unit} · sebelumnya {formatRupiah(item.previousPrice)}
                  </p>

                  <div className="mt-4">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-300"
                        style={{
                          width: `${clamp(position, 0, 100)}%`,
                        }}
                      />
                    </div>
                    <div className="mt-1.5 flex justify-between text-[10px] text-slate-400">
                      <span>{formatRupiah(item.minPrice)}</span>
                      <span>Kisaran pasar</span>
                      <span>{formatRupiah(item.maxPrice)}</span>
                    </div>
                  </div>

                  <p className="mt-3 text-[11px] text-slate-400">
                    {isUp ? "Naik" : isDown ? "Turun" : "Stabil"}{" "}
                    {formatPercent(item.changePercent)} dari pembaruan sebelumnya
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section
          aria-labelledby="kalkulator-title"
          className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8"
        >
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="kalkulator-title"
                className="text-lg font-bold text-white sm:text-xl"
              >
                Kalkulator Harga Sembako
              </h2>
              <p className="text-sm text-slate-400">
                Masukkan jumlah beras, minyak, endog, dan terigu, atau pakai
                tombol cepat ¼ dan ½ sesuai harga pasar. Subtotal tiap barang
                dan total belanja dihitung otomatis.
              </p>
            </div>
            <button
              type="button"
              onClick={resetCalculator}
              data-testid="reset-calculator"
              className="cursor-pointer rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
            >
              Reset
            </button>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
            <div className="space-y-3">
              {rows.map(({ item, subtotal }) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/50 p-4 sm:grid-cols-[1.4fr_auto_1fr]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-xl">
                      <span aria-hidden="true">{item.emoji}</span>
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {item.name}
                      </p>
                      <p
                        data-testid={`calc-price-${item.id}`}
                        className="text-xs text-slate-400"
                      >
                        {formatRupiah(item.price)} / {item.unit}
                      </p>
                      <p
                        data-testid={`fraction-prices-${item.id}`}
                        className="mt-0.5 text-[11px] text-slate-500"
                      >
                        ¼ {item.unit} = {formatRupiah(Math.round(item.price * 0.25))} · ½{" "}
                        {item.unit} = {formatRupiah(Math.round(item.price * 0.5))}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-1.5 sm:items-center">
                    <div className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label={`Kurangi ${item.shortName}`}
                      onClick={() => adjustQuantity(item.id, -1)}
                      data-testid={`minus-${item.id}`}
                      className="h-9 w-9 cursor-pointer rounded-lg border border-white/15 bg-white/5 text-lg font-bold text-white transition hover:bg-white/10"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min="0"
                      max="999"
                      step="0.25"
                      inputMode="decimal"
                      value={qty[item.id]}
                      onChange={(event) =>
                        setQuantity(item.id, event.target.value)
                      }
                      placeholder="0"
                      aria-label={`Jumlah ${item.name} (${item.unit})`}
                      data-testid={`qty-${item.id}`}
                      className="h-9 w-20 rounded-lg border border-white/15 bg-slate-950/60 text-center text-sm font-semibold text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30"
                    />
                    <button
                      type="button"
                      aria-label={`Tambah ${item.shortName}`}
                      onClick={() => adjustQuantity(item.id, 1)}
                      data-testid={`plus-${item.id}`}
                      className="h-9 w-9 cursor-pointer rounded-lg border border-white/15 bg-white/5 text-lg font-bold text-white transition hover:bg-white/10"
                    >
                      +
                    </button>
                    <span className="ml-1 text-xs text-slate-400">
                      {item.unit}
                    </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => addFraction(item.id, 0.25)}
                        data-testid={`add-quarter-${item.id}`}
                        aria-label={`Tambah 1/4 ${item.unit} ${item.shortName}`}
                        className="cursor-pointer rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 transition hover:bg-emerald-400/20"
                      >
                        + ¼ {item.unit}
                      </button>
                      <button
                        type="button"
                        onClick={() => addFraction(item.id, 0.5)}
                        data-testid={`add-half-${item.id}`}
                        aria-label={`Tambah 1/2 ${item.unit} ${item.shortName}`}
                        className="cursor-pointer rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 transition hover:bg-emerald-400/20"
                      >
                        + ½ {item.unit}
                      </button>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-[11px] uppercase tracking-wider text-slate-400">
                      Subtotal
                    </p>
                    <p
                      data-testid={`subtotal-${item.id}`}
                      className="font-mono text-base font-bold text-white"
                    >
                      {formatRupiah(subtotal)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <aside className="flex flex-col justify-between rounded-2xl border border-emerald-400/25 bg-gradient-to-b from-emerald-400/15 to-slate-900/60 p-5">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-200">
                  Ringkasan Belanja
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {filledRows.map(({ item, amount, subtotal }) => (
                    <li
                      key={item.id}
                      data-testid={`summary-${item.id}`}
                      className="flex items-start justify-between gap-2 text-slate-200"
                    >
                      <span>
                        {item.shortName}{" "}
                        <span className="text-xs text-slate-400">
                          {formatQuantity(amount)} {item.unit} ×{" "}
                          {formatRupiah(item.price)}
                        </span>
                      </span>
                      <span className="whitespace-nowrap font-semibold text-white">
                        {formatRupiah(subtotal)}
                      </span>
                    </li>
                  ))}
                  {filledRows.length === 0 && (
                    <li
                      data-testid="empty-cart"
                      className="text-xs leading-relaxed text-slate-400"
                    >
                      Belum ada barang. Masukkan jumlah untuk mulai menghitung.
                    </li>
                  )}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>Total barang</span>
                  <span data-testid="total-items">
                    {formatQuantity(totalItems)} item
                  </span>
                </div>
                <div className="mt-2 flex items-end justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-200">
                    Total Belanja
                  </span>
                  <span
                    data-testid="grand-total"
                    className="font-mono text-2xl font-black text-amber-300"
                  >
                    {formatRupiah(grandTotal)}
                  </span>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                  Total dihitung dari harga pasar terbaru dan ikut menyesuaikan
                  saat harga berubah tiap 40 detik.
                </p>
              </div>
            </aside>
          </div>
        </section>

        <footer className="pb-4 text-center text-xs text-slate-500">
          Dzikri Market · Harga merupakan simulasi pasar Indonesia untuk 4
          kebutuhan pokok · Sesi tersimpan aman di cookie HTTP-only
        </footer>
      </main>
    </div>
  );
}
