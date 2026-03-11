'use client'

import { useState } from 'react'
import type { Proposal, Section } from '@/types/proposal'
import { formatDate } from '@/lib/utils'
import CoverSection from './sections/CoverSection'
import TextSection from './sections/TextSection'
import ServicesSection from './sections/ServicesSection'
import PricingSection from './sections/PricingSection'
import TimelineSection from './sections/TimelineSection'
import AboutSection from './sections/AboutSection'
import CTASection from './sections/CTASection'

function renderSection(section: Section, proposalId: string, onAccept: () => void) {
  switch (section.type) {
    case 'cover':    return <CoverSection key="cover" section={section} />
    case 'text':     return <TextSection key={section.heading} section={section} />
    case 'services': return <ServicesSection key={section.heading} section={section} />
    case 'pricing':  return <PricingSection key={section.heading} section={section} />
    case 'timeline': return <TimelineSection key={section.heading} section={section} />
    case 'about':    return <AboutSection key={section.heading} section={section} />
    case 'cta':      return <CTASection key="cta" section={section} proposalId={proposalId} onAccept={onAccept} />
    default:         return null
  }
}

export default function ProposalView({ proposal }: { proposal: Proposal }) {
  const [accepted, setAccepted] = useState(proposal.status === 'accepted')

  return (
    <div className="min-h-screen bg-white">
      {accepted && (
        <div className="bg-green-500 text-white text-center py-3 text-sm font-medium">
          This proposal has been accepted. {proposal.acceptedAt ? `Accepted on ${formatDate(proposal.acceptedAt)}` : ''}
        </div>
      )}
      {proposal.sections.map((section, i) =>
        <div key={i}>{renderSection(section, proposal._id, () => setAccepted(true))}</div>
      )}
    </div>
  )
}
