import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import Tower from '@/models/Tower'

export async function GET(req, { params }) {
  try {
    await connectDB()
    const tower = await Tower.findById(params.id)
    if (!tower) return NextResponse.json({ error: 'Tower not found' }, { status: 404 })
    return NextResponse.json({ tower })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function PUT(req, { params }) {
  try {
    await connectDB()
    const data = await req.json()
    const tower = await Tower.findByIdAndUpdate(params.id, data, { new: true })
    if (!tower) return NextResponse.json({ error: 'Tower not found' }, { status: 404 })
    return NextResponse.json({ tower })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function DELETE(req, { params }) {
  try {
    await connectDB()
    const tower = await Tower.findByIdAndDelete(params.id)
    if (!tower) return NextResponse.json({ error: 'Tower not found' }, { status: 404 })
    return NextResponse.json({ message: 'Tower deleted' })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
