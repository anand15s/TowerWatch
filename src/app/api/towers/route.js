import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import Tower from '@/models/Tower'
import { fetchMibForModel, parseMibOids } from '@/services/mibFetcher'

export async function GET() {
  try {
    await connectDB()
    const towers = await Tower.find().sort({ createdAt: -1 })
    return NextResponse.json({ towers })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function POST(req) {
  try {
    await connectDB()
    const data = await req.json()

    // Fetch MIBs for each hardware device
    if (data.hardware && data.hardware.length > 0) {
      for (const hw of data.hardware) {
        const mibResult = await fetchMibForModel(hw.model)
        if (mibResult.success) {
          hw.mibFile = mibResult.mibFile
          if (mibResult.content) {
            hw.mibOids = parseMibOids(mibResult.content)
          }
        }
      }
    }

    const tower = await Tower.create(data)
    return NextResponse.json({ tower }, { status: 201 })
  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json({ error: 'Tower with this IP already exists' }, { status: 409 })
    }
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
