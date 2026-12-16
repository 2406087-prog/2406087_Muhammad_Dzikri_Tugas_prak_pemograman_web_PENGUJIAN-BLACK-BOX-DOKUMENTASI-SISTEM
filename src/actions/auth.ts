"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, encodeSession } from "@/lib/session";

const DB_ERROR_MESSAGE =
  "Gagal terhubung ke database. Periksa pengaturan DATABASE_URL.";

export interface AuthFormState {
  error?: string;
}

export async function registerAction(
  _prevState: AuthFormState | undefined,
  formData: FormData
): Promise<AuthFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const username = String(formData.get("username") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!name || !username || !password) {
    return { error: "Nama, username, dan password wajib diisi!" };
  }
  if (username.length < 3) {
    return { error: "Username minimal 3 karakter!" };
  }
  if (!/^[a-z0-9._]+$/.test(username)) {
    return {
      error: "Username hanya boleh berisi huruf, angka, titik, dan garis bawah!",
    };
  }
  if (password.length < 6) {
    return { error: "Password minimal 6 karakter!" };
  }

  try {
    const existingUser = await prisma.user.findUnique({ where: { username } });
    if (existingUser) {
      return { error: "Username sudah terdaftar! Silakan gunakan username lain." };
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await prisma.user.create({
      data: { name, username, password: hashedPassword },
    });
  } catch {
    return { error: DB_ERROR_MESSAGE };
  }

  redirect("/login");
}

export async function loginAction(
  _prevState: AuthFormState | undefined,
  formData: FormData
): Promise<AuthFormState> {
  const username = String(formData.get("username") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!username || !password) {
    return { error: "Username dan password wajib diisi!" };
  }

  let user;
  try {
    user = await prisma.user.findUnique({ where: { username } });
  } catch {
    return { error: DB_ERROR_MESSAGE };
  }

  if (!user) {
    return { error: "Username tidak ditemukan dalam sistem!" };
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return { error: "Password yang Anda masukkan salah!" };
  }

  const cookieStore = await cookies();
  cookieStore.set(
    SESSION_COOKIE,
    encodeSession({
      id: user.id,
      name: user.name,
      username: user.username,
      role: user.role,
      loginAt: new Date().toISOString(),
    }),
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24,
      path: "/",
    }
  );

  redirect("/dashboard");
}

export async function logoutAction(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
  redirect("/login");
}
