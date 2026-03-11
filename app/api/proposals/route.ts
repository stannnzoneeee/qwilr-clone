import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import { ProposalModel } from '@/lib/models/Proposal'
import { generateSlug } from '@/lib/utils'

export async function GET() {
  try {
    await connectDB()
    const proposals = await ProposalModel.find().sort({ updatedAt: -1 }).lean()
    return NextResponse.json(proposals)
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch proposals' }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    await connectDB()
    const body = await req.json()
    const proposal = await ProposalModel.create({
      ...body,
      slug: generateSlug(),
    })
    return NextResponse.json(proposal, { status: 201 })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to create proposal' }, { status: 500 })
  }
}
