import { neon } from "@neondatabase/serverless"

// pastikan ada DATABASE_URL
if (!process.env.DATABASE_URL) {
  throw new Error("❌ DATABASE_URL is not defined. Cek .env.local!")
}

// sql di sini adalah function async yang bisa dipanggil
export const sql = neon(process.env.DATABASE_URL)
