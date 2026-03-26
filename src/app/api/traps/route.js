import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import Trap from '@/models/Trap'

export async function GET(req) {
  try {
    await connectDB()
    const { searchParams } = new URL(req.url)
    const limit = parseInt(searchParams.get('limit') || '50')
    const severity = searchParams.get('severity')

    const query = severity ? { severity } : {}
    const traps = await Trap.find(query).sort({ timestamp: -1 }).limit(limit)

    return NextResponse.json({ traps })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
