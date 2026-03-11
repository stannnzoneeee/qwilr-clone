'use client'

import { useState, useCallback } from 'react'
import type { Proposal, CreateProposalInput, Section, SectionType } from '@/types/proposal'
import SectionEditor from './SectionEditor'
import SectionPicker from './SectionPicker'

interface Props {
  mode: 'create' | 'edit'
  initialData?: Proposal
  onSave: (data: CreateProposalInput) => Promise<void>
  saving: boolean
}

const defaultCover = (): Section => ({
  type: 'cover',
  title: 'Project Proposal',
  subtitle: 'AI Automation System',
  senderName: 'Stan',
  senderBrand: 'Stanzzzone',
  clientName: 'Client Name',
  clientCompany: 'Company',
  validDays: 14,
})

export default function ProposalBuilder({ mode, initialData, onSave, saving }: Props) {
  const [title, setTitle] = useState(initialData?.title ?? '')
  const [clientName, setClientName] = useState(initialData?.clientName ?? '')
  const [clientCompany, setClientCompany] = useState(initialData?.clientCompany ?? '')
  const [clientEmail, setClientEmail] = useState(initialData?.clientEmail ?? '')
  const [status, setStatus] = useState(initialData?.status ?? 'draft')
  const [sections, setSections] = useState<Section[]>(
    initialData?.sections ?? [defaultCover()]
  )
  const [showPicker, setShowPicker] = useState(false)

  const addSection = useCallback((type: SectionType) => {
    const defaults: Record<SectionType, Section> = {
      cover: defaultCover(),
      text: { type: 'text', heading: 'Section Title', body: 'Write your content here...' },
      services: {
        type: 'services',
        heading: 'What\'s Included',
        items: [{ icon: '⚡', title: 'Service', description: 'Description of what you deliver.' }],
      },
      pricing: {
        type: 'pricing',
        heading: 'Investment',
        items: [{ label: 'Service', description: '', amount: 500 }],
        note: 'Prices are in USD. 50% deposit required to begin.',
      },
      timeline: {
        type: 'timeline',
        heading: 'Timeline',
        phases: [{ phase: '1', title: 'Discovery', description: 'Requirements & planning', duration: '3 days' }],
      },
      about: {
        type: 'about',
        heading: 'About Me',
        bio: 'I\'m Stan, a freelance AI Automation & Software Developer based in the Philippines.',
        skills: ['n8n', 'OpenAI', 'Next.js', 'Python', 'Vapi'],
      },
      cta: {
        type: 'cta',
        heading: 'Ready to get started?',
        subheading: 'Accept this proposal to kick things off.',
        buttonText: 'Accept Proposal',
        email: 'stan@stanzzzone.com',
      },
    }
    setSections((prev) => [...prev, defaults[type]])
    setShowPicker(false)
  }, [])

  const updateSection = useCallback((index: number, updated: Section) => {
    setSections((prev) => prev.map((s, i) => (i === index ? updated : s)))
  }, [])

  const removeSection = useCallback((index: number) => {
    setSections((prev) => prev.filter((_, i) => i !== index))
  }, [])

  const moveSection = useCallback((index: number, direction: 'up' | 'down') => {
    setSections((prev) => {
      const next = [...prev]
      const swap = direction === 'up' ? index - 1 : index + 1
      if (swap < 0 || swap >= next.length) return prev
      ;[next[index], next[swap]] = [next[swap], next[index]]
      return next
    })
  }, [])

  async function handleSave() {
    await onSave({ title, clientName, clientCompany, clientEmail, status, sections })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-40">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Proposal title..."
          className="text-lg font-semibold bg-transparent outline-none text-gray-900 w-72"
        />
        <div className="flex items-center gap-3">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as Proposal['status'])}
            className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-600"
          >
            <option value="draft">Draft</option>
            <option value="sent">Sent</option>
            <option value="accepted">Accepted</option>
            <option value="declined">Declined</option>
          </select>
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium px-4 py-2 rounded-lg disabled:opacity-50 transition-colors"
          >
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8">
        {/* Client info */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6 grid grid-cols-3 gap-4">
          <div>
            <label className="text-xs text-gray-500 block mb-1">Client Name</label>
            <input
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-brand-500"
              placeholder="Jane Smith"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Company</label>
            <input
              value={clientCompany}
              onChange={(e) => setClientCompany(e.target.value)}
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-brand-500"
              placeholder="Acme Inc."
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Client Email</label>
            <input
              value={clientEmail}
              onChange={(e) => setClientEmail(e.target.value)}
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-brand-500"
              placeholder="jane@acme.com"
            />
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-4">
          {sections.map((section, index) => (
            <SectionEditor
              key={index}
              index={index}
              section={section}
              total={sections.length}
              onChange={(updated) => updateSection(index, updated)}
              onRemove={() => removeSection(index)}
              onMove={(dir) => moveSection(index, dir)}
            />
          ))}
        </div>

        {/* Add section */}
        <div className="mt-6">
          {showPicker ? (
            <SectionPicker onSelect={addSection} onClose={() => setShowPicker(false)} />
          ) : (
            <button
              onClick={() => setShowPicker(true)}
              className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-sm text-gray-400 hover:border-brand-400 hover:text-brand-500 transition-colors"
            >
              + Add Section
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
