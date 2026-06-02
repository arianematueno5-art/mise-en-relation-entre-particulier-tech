import { prisma } from "./lib/prisma";

async function main() {
  console.log("Connecting to DB...");
  try {
    const users = await prisma.user.findMany();
    console.log("Users in DB:", users);
  } catch (error) {
    console.error("DB Error:", error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
