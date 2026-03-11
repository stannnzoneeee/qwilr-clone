import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import { ProposalModel } from '@/lib/models/Proposal'

export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    await connectDB()
    const body = await req.json()
    const proposal = await ProposalModel.findByIdAndUpdate(
      params.id,
      {
        status: 'accepted',
        acceptedAt: new Date(),
        acceptedBy: body.name ?? 'Client',
      },
      { new: true }
    ).lean()
    if (!proposal) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(proposal)
  } catch {
    return NextResponse.json({ error: 'Failed to accept proposal' }, { status: 500 })
  }
}
