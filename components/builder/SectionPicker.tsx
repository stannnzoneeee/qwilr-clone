'use client'

import type { SectionType } from '@/types/proposal'

const SECTIONS: { type: SectionType; label: string; description: string; icon: string }[] = [
  { type: 'cover',    label: 'Cover',    description: 'Title, client name, and date',      icon: '🎯' },
  { type: 'text',     label: 'Text',     description: 'Heading and body content',           icon: '📝' },
  { type: 'services', label: 'Services', description: 'List of services with icons',        icon: '⚡' },
  { type: 'pricing',  label: 'Pricing',  description: 'Itemized pricing table',             icon: '💰' },
  { type: 'timeline', label: 'Timeline', description: 'Phase-by-phase project timeline',   icon: '📅' },
  { type: 'about',    label: 'About',    description: 'Your bio and skills',                icon: '👤' },
  { type: 'cta',      label: 'Accept',   description: 'Call-to-action with accept button',  icon: '✅' },
]

interface Props {
  onSelect: (type: SectionType) => void
  onClose: () => void
}

export default function SectionPicker({ onSelect, onClose }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-medium text-gray-700">Add a section</p>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-sm">Cancel</button>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {SECTIONS.map((s) => (
          <button
            key={s.type}
            onClick={() => onSelect(s.type)}
            className="flex flex-col items-start p-3 rounded-lg border border-gray-100 hover:border-brand-400 hover:bg-brand-50 transition-colors text-left"
          >
            <span className="text-xl mb-1">{s.icon}</span>
            <span className="text-sm font-medium text-gray-800">{s.label}</span>
            <span className="text-xs text-gray-400 mt-0.5">{s.description}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
