'use client'

import { useState } from 'react'
import type { CTASection as CTASectionType } from '@/types/proposal'

interface Props {
  section: CTASectionType
  proposalId: string
  onAccept: () => void
}

export default function CTASection({ section, proposalId, onAccept }: Props) {
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  async function handleAccept() {
    if (!name.trim()) return
    setLoading(true)
    try {
      await fetch(`/api/proposals/${proposalId}/accept`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      })
      setDone(true)
      onAccept()
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-brand-600 to-brand-700 text-white text-center">
      <div className="max-w-lg mx-auto">
        {done ? (
          <>
            <p className="text-5xl mb-4">🎉</p>
            <h2 className="text-3xl font-bold mb-3">You're in!</h2>
            <p className="text-brand-100">Proposal accepted. Stan will be in touch shortly.</p>
          </>
        ) : (
          <>
            <h2 className="text-3xl font-bold mb-3">{section.heading}</h2>
            <p className="text-brand-100 mb-10">{section.subheading}</p>
            <div className="bg-white/10 backdrop-blur rounded-2xl p-6 space-y-3">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full bg-white text-gray-900 text-sm rounded-xl px-4 py-3 outline-none placeholder-gray-400"
              />
              <button
                onClick={handleAccept}
                disabled={loading || !name.trim()}
                className="w-full bg-white text-brand-600 font-semibold py-3 rounded-xl hover:bg-brand-50 disabled:opacity-50 transition-colors"
              >
                {loading ? 'Accepting...' : section.buttonText}
              </button>
            </div>
            <p className="text-brand-200 text-sm mt-4">
              Questions? <a href={`mailto:${section.email}`} className="underline">{section.email}</a>
            </p>
          </>
        )}
      </div>
    </section>
  )
}
