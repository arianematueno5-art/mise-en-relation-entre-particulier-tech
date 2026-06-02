import "dotenv/config";
import { defineConfig } from "prisma/config";
import dotenv from "dotenv";
dotenv.config(); 
export default defineConfig({
  schema: "src/config/prisma/schema.prisma",
  migrations: {
    path: "src/config/prisma/migrations",
  },
  datasource: {
    url: process.env.DATABASE_URL,
  },
});