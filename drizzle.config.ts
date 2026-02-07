import { defineConfig } from "drizzle-kit";

const DATABASE_HOST = process.env.DATABASE_HOST || "localhost";
const DATABASE_PORT = process.env.DATABASE_PORT || "5432";
const DATABASE_USER = process.env.DATABASE_USER || "postgres";
const DATABASE_PASSWORD = process.env.DATABASE_PASSWORD || "postgres";
const DATABASE_NAME = process.env.DATABASE_NAME || "pick_on_pin";

const DATABASE_URL = 
  process.env.DATABASE_URL || 
  `postgresql://${DATABASE_USER}:${DATABASE_PASSWORD}@${DATABASE_HOST}:${DATABASE_PORT}/${DATABASE_NAME}`;

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/**/*.schema.ts",
  dbCredentials: {
    url: DATABASE_URL,
  },
});