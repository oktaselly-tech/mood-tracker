import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

async function main() {
  try {
    const rows = await sql`SELECT NOW()`
    console.log("✅ DB Connected:", rows)
  } catch (err) {
    console.error("❌ DB Error:", err)
  }
}

main()
