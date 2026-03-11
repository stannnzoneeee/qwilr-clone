'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import ProposalBuilder from '@/components/builder/ProposalBuilder'
import type { CreateProposalInput } from '@/types/proposal'

export default function NewProposalPage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)

  async function handleSave(data: CreateProposalInput) {
    setSaving(true)
    try {
      const res = await fetch('/api/proposals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Failed to create')
      const proposal = await res.json()
      router.push(`/proposals/${proposal._id}/edit`)
    } catch (err) {
      alert('Failed to save proposal. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <ProposalBuilder
      mode="create"
      onSave={handleSave}
      saving={saving}
    />
  )
}
