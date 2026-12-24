import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // Empty when DATABASE_URL is missing so `prisma generate` works on a fresh
    // clone before `.env` exists. Commands that need the database still fail
    // until DATABASE_URL is set.
    url: process.env.DATABASE_URL ?? "",
  },
});
