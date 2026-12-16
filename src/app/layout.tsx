import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dzikri Market - Harga Pasar Sembako & Kalkulator Belanja",
  description:
    "Dzikri Market menampilkan harga pasar 4 kebutuhan pokok (beras, minyak goreng, endog, dan terigu) yang diperbarui setiap 40 detik, lengkap dengan kalkulator belanja.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
