import Link from 'next/link'
import { connectDB } from '@/lib/mongodb'
import { ProposalModel } from '@/lib/models/Proposal'
import { formatDate, statusColor } from '@/lib/utils'
import type { Proposal } from '@/types/proposal'

export const dynamic = 'force-dynamic'

async function getProposals(): Promise<Proposal[]> {
  await connectDB()
  const docs = await ProposalModel.find().sort({ updatedAt: -1 }).lean()
  return JSON.parse(JSON.stringify(docs))
}

export default async function DashboardPage() {
  const proposals = await getProposals()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">Proposals</h1>
          <Link
            href="/proposals/new"
            className="bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            + New Proposal
          </Link>
        </div>
      </header>

      {/* Stats */}
      <div className="max-w-5xl mx-auto px-6 py-6">
        <div className="grid grid-cols-4 gap-4 mb-8">
          {(['draft', 'sent', 'accepted', 'declined'] as const).map((status) => {
            const count = proposals.filter((p) => p.status === status).length
            return (
              <div key={status} className="bg-white rounded-xl border border-gray-200 p-4">
                <p className="text-sm text-gray-500 capitalize">{status}</p>
                <p className="text-2xl font-semibold mt-1">{count}</p>
              </div>
            )
          })}
        </div>

        {/* Proposals List */}
        {proposals.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <p className="text-lg font-medium">No proposals yet</p>
            <p className="text-sm mt-1">Create your first proposal to get started</p>
            <Link
              href="/proposals/new"
              className="mt-4 inline-block bg-brand-500 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-brand-600 transition-colors"
            >
              Create Proposal
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {proposals.map((proposal) => (
              <div
                key={proposal._id}
                className="bg-white rounded-xl border border-gray-200 p-5 flex items-center justify-between hover:border-brand-500 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="font-medium text-gray-900">{proposal.title}</h2>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${statusColor(proposal.status)}`}>
                      {proposal.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {proposal.clientName}
                    {proposal.clientCompany ? ` · ${proposal.clientCompany}` : ''}
                    {' · '}Updated {formatDate(proposal.updatedAt)}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-gray-400">{proposal.viewCount} views</span>
                  <Link
                    href={`/p/${proposal.slug}`}
                    target="_blank"
                    className="text-gray-500 hover:text-brand-500 px-3 py-1.5 rounded-lg hover:bg-brand-50 transition-colors"
                  >
                    View
                  </Link>
                  <Link
                    href={`/proposals/${proposal._id}/edit`}
                    className="text-gray-500 hover:text-brand-500 px-3 py-1.5 rounded-lg hover:bg-brand-50 transition-colors"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
