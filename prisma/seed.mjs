// Seed akun demo Dzikri Market.
// Jalankan setelah `npm run db:push`:  npm run db:seed
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const accounts = [
  {
    name: "M. Dzikri",
    username: "m.dzikri",
    password: "dzikri23",
    role: "Admin",
  },
];

async function main() {
  for (const account of accounts) {
    const hashedPassword = await bcrypt.hash(account.password, 10);
    await prisma.user.upsert({
      where: { username: account.username },
      update: { name: account.name, password: hashedPassword, role: account.role },
      create: {
        name: account.name,
        username: account.username,
        password: hashedPassword,
        role: account.role,
      },
    });
    console.log(`Akun siap: ${account.username} / ${account.password}`);
  }
}

main()
  .catch((error) => {
    console.error("Seed gagal:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
