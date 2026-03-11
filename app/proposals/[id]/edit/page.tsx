'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import ProposalBuilder from '@/components/builder/ProposalBuilder'
import type { Proposal, CreateProposalInput } from '@/types/proposal'
import { getShareUrl } from '@/lib/utils'

export default function EditProposalPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [proposal, setProposal] = useState<Proposal | null>(null)
  const [saving, setSaving] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    fetch(`/api/proposals/${params.id}`)
      .then((r) => r.json())
      .then(setProposal)
  }, [params.id])

  async function handleSave(data: CreateProposalInput) {
    setSaving(true)
    try {
      await fetch(`/api/proposals/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!confirm('Delete this proposal?')) return
    await fetch(`/api/proposals/${params.id}`, { method: 'DELETE' })
    router.push('/')
  }

  function copyLink() {
    if (!proposal) return
    navigator.clipboard.writeText(getShareUrl(proposal.slug))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!proposal) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Loading...
      </div>
    )
  }

  return (
    <div>
      {/* Toolbar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <button onClick={() => router.push('/')} className="text-sm text-gray-500 hover:text-gray-900">
          ← Back
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={copyLink}
            className="text-sm text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50"
          >
            {copied ? 'Copied!' : 'Copy Link'}
          </button>
          <a
            href={`/p/${proposal.slug}`}
            target="_blank"
            className="text-sm text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50"
          >
            Preview
          </a>
          <button
            onClick={handleDelete}
            className="text-sm text-red-500 border border-red-100 px-3 py-1.5 rounded-lg hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      </div>

      <div className="pt-14">
        <ProposalBuilder
          mode="edit"
          initialData={proposal}
          onSave={handleSave}
          saving={saving}
        />
      </div>
    </div>
  )
}
