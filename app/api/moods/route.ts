import { NextResponse } from "next/server"
import { sql } from "@/lib/db"

export const runtime = "edge"

// GET semua data mood
export async function GET() {
  try {
    const rows = await sql`SELECT * FROM "MoodEntry" ORDER BY createdAt DESC`
    return NextResponse.json(rows)
  } catch (err: any) {
    console.error("GET error:", err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

// POST tambah mood
export async function POST(req: Request) {
  try {
    const { mood, note } = await req.json()
    const rows = await sql`
      INSERT INTO "MoodEntry" (mood, note)
      VALUES (${mood}, ${note})
      RETURNING *
    `
    return NextResponse.json(rows[0], { status: 201 })
  } catch (err: any) {
    console.error("POST error:", err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

// PUT update mood/note
export async function PUT(req: Request) {
  try {
    const { id, mood, note } = await req.json()
    const rows = await sql`
      UPDATE "MoodEntry"
      SET mood = ${mood}, note = ${note}
      WHERE id = ${id}
      RETURNING *
    `
    return NextResponse.json(rows[0])
  } catch (err: any) {
    console.error("PUT error:", err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

// DELETE hapus mood
export async function DELETE(req: Request) {
  try {
    const { id } = await req.json()
    await sql`DELETE FROM "MoodEntry" WHERE id = ${id}`
    return NextResponse.json({ ok: true })
  } catch (err: any) {
    console.error("DELETE error:", err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
