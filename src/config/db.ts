import { PrismaClient } from "../generated/prisma-auth";
import { PrismaPg } from "@prisma/adapter-pg";
import dotenv from "dotenv";

dotenv.config();

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
});

async function connectDB() {
  try {
    await prisma.$connect();
    console.log("✅ Connecté à PostgreSQL avec Prisma");
  } catch (error) {
    console.error("❌ Erreur connexion Prisma :", error);
  }
}

connectDB();

export default prisma;
