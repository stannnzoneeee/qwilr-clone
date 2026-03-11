import { notFound } from 'next/navigation'
import { connectDB } from '@/lib/mongodb'
import { ProposalModel } from '@/lib/models/Proposal'
import ProposalView from '@/components/proposal/ProposalView'
import type { Proposal } from '@/types/proposal'

export const dynamic = 'force-dynamic'

async function getProposal(slug: string): Promise<Proposal | null> {
  await connectDB()
  const doc = await ProposalModel.findOneAndUpdate(
    { slug },
    { $inc: { viewCount: 1 } },
    { new: true }
  ).lean()
  if (!doc) return null
  return JSON.parse(JSON.stringify(doc))
}

export default async function PublicProposalPage({ params }: { params: { slug: string } }) {
  const proposal = await getProposal(params.slug)
  if (!proposal) notFound()

  return <ProposalView proposal={proposal} />
}
