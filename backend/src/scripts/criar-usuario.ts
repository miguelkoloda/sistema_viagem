import "dotenv/config";
import * as argon2 from "argon2";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const senha = process.env.ADMIN_PASSWORD;

  if (!email || !senha) {
    throw new Error(
      "Informe ADMIN_EMAIL e ADMIN_PASSWORD para criar o usuário.",
    );
  }

  if (senha.length < 8) {
    throw new Error("ADMIN_PASSWORD deve ter pelo menos 8 caracteres.");
  }

  const usuarios = await prisma.usuario.findMany({
    orderBy: { id: "asc" },
  });

  if (usuarios.length > 1) {
    throw new Error(
      "Existem vários usuários no banco. Corrija os dados antes de continuar.",
    );
  }

  const senhaHash = await argon2.hash(senha);
  const usuario = usuarios[0]
    ? await prisma.usuario.update({
        where: { id: usuarios[0].id },
        data: { email, senhaHash },
      })
    : await prisma.usuario.create({
        data: { email, senhaHash },
      });

  console.log(`Usuário ${usuario.email} configurado com sucesso.`);
}

main()
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
