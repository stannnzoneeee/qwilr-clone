import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import { ProposalModel } from '@/lib/models/Proposal'

export async function GET(_: Request, { params }: { params: { slug: string } }) {
  try {
    await connectDB()
    const proposal = await ProposalModel.findOne({ slug: params.slug }).lean()
    if (!proposal) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(proposal)
  } catch {
    return NextResponse.json({ error: 'Failed to fetch proposal' }, { status: 500 })
  }
}
