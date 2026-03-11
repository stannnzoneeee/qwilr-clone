import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import { ProposalModel } from '@/lib/models/Proposal'

export async function POST(_: Request, { params }: { params: { id: string } }) {
  try {
    await connectDB()
    await ProposalModel.findByIdAndUpdate(params.id, { $inc: { viewCount: 1 } })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Failed to track view' }, { status: 500 })
  }
}
