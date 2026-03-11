'use client'

import type { Section } from '@/types/proposal'

interface Props {
  index: number
  section: Section
  total: number
  onChange: (updated: Section) => void
  onRemove: () => void
  onMove: (dir: 'up' | 'down') => void
}

export default function SectionEditor({ index, section, total, onChange, onRemove, onMove }: Props) {
  function update(partial: Partial<Section>) {
    onChange({ ...section, ...partial } as Section)
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Section header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-100">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">{section.type}</span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onMove('up')}
            disabled={index === 0}
            className="text-gray-400 hover:text-gray-700 disabled:opacity-30 p-1"
          >↑</button>
          <button
            onClick={() => onMove('down')}
            disabled={index === total - 1}
            className="text-gray-400 hover:text-gray-700 disabled:opacity-30 p-1"
          >↓</button>
          <button
            onClick={onRemove}
            className="text-red-400 hover:text-red-600 p-1 ml-1"
          >✕</button>
        </div>
      </div>

      <div className="p-4 space-y-3">
        {section.type === 'cover' && (
          <>
            <Field label="Proposal Title" value={section.title} onChange={(v) => update({ title: v })} />
            <Field label="Subtitle" value={section.subtitle} onChange={(v) => update({ subtitle: v })} />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Your Name" value={section.senderName} onChange={(v) => update({ senderName: v })} />
              <Field label="Your Brand" value={section.senderBrand} onChange={(v) => update({ senderBrand: v })} />
              <Field label="Client Name" value={section.clientName} onChange={(v) => update({ clientName: v })} />
              <Field label="Client Company" value={section.clientCompany} onChange={(v) => update({ clientCompany: v })} />
            </div>
            <Field label="Valid for (days)" value={String(section.validDays)} onChange={(v) => update({ validDays: Number(v) })} type="number" />
          </>
        )}

        {section.type === 'text' && (
          <>
            <Field label="Heading" value={section.heading} onChange={(v) => update({ heading: v })} />
            <TextArea label="Body" value={section.body} onChange={(v) => update({ body: v })} />
          </>
        )}

        {section.type === 'services' && (
          <>
            <Field label="Section Heading" value={section.heading} onChange={(v) => update({ heading: v })} />
            {section.items.map((item, i) => (
              <div key={i} className="border border-gray-100 rounded-lg p-3 space-y-2">
                <div className="flex gap-2">
                  <Field label="Icon" value={item.icon} onChange={(v) => {
                    const items = [...section.items]; items[i] = { ...item, icon: v }
                    update({ items })
                  }} />
                  <div className="flex-1">
                    <Field label="Title" value={item.title} onChange={(v) => {
                      const items = [...section.items]; items[i] = { ...item, title: v }
                      update({ items })
                    }} />
                  </div>
                </div>
                <Field label="Description" value={item.description} onChange={(v) => {
                  const items = [...section.items]; items[i] = { ...item, description: v }
                  update({ items })
                }} />
                <button
                  onClick={() => update({ items: section.items.filter((_, j) => j !== i) })}
                  className="text-xs text-red-400 hover:text-red-600"
                >Remove</button>
              </div>
            ))}
            <button
              onClick={() => update({ items: [...section.items, { icon: '⚡', title: '', description: '' }] })}
              className="text-sm text-brand-500 hover:text-brand-700"
            >+ Add Service</button>
          </>
        )}

        {section.type === 'pricing' && (
          <>
            <Field label="Section Heading" value={section.heading} onChange={(v) => update({ heading: v })} />
            {section.items.map((item, i) => (
              <div key={i} className="border border-gray-100 rounded-lg p-3 grid grid-cols-3 gap-2 items-end">
                <Field label="Label" value={item.label} onChange={(v) => {
                  const items = [...section.items]; items[i] = { ...item, label: v }
                  update({ items })
                }} />
                <Field label="Description" value={item.description} onChange={(v) => {
                  const items = [...section.items]; items[i] = { ...item, description: v }
                  update({ items })
                }} />
                <div className="flex items-end gap-2">
                  <Field label="Amount ($)" value={String(item.amount)} type="number" onChange={(v) => {
                    const items = [...section.items]; items[i] = { ...item, amount: Number(v) }
                    update({ items })
                  }} />
                  <button
                    onClick={() => update({ items: section.items.filter((_, j) => j !== i) })}
                    className="text-red-400 hover:text-red-600 mb-2 text-sm"
                  >✕</button>
                </div>
              </div>
            ))}
            <button
              onClick={() => update({ items: [...section.items, { label: '', description: '', amount: 0 }] })}
              className="text-sm text-brand-500 hover:text-brand-700"
            >+ Add Line Item</button>
            <Field label="Pricing Note" value={section.note} onChange={(v) => update({ note: v })} />
          </>
        )}

        {section.type === 'timeline' && (
          <>
            <Field label="Section Heading" value={section.heading} onChange={(v) => update({ heading: v })} />
            {section.phases.map((phase, i) => (
              <div key={i} className="border border-gray-100 rounded-lg p-3 grid grid-cols-2 gap-2">
                <Field label="Phase #" value={phase.phase} onChange={(v) => {
                  const phases = [...section.phases]; phases[i] = { ...phase, phase: v }
                  update({ phases })
                }} />
                <Field label="Duration" value={phase.duration} onChange={(v) => {
                  const phases = [...section.phases]; phases[i] = { ...phase, duration: v }
                  update({ phases })
                }} />
                <Field label="Title" value={phase.title} onChange={(v) => {
                  const phases = [...section.phases]; phases[i] = { ...phase, title: v }
                  update({ phases })
                }} />
                <Field label="Description" value={phase.description} onChange={(v) => {
                  const phases = [...section.phases]; phases[i] = { ...phase, description: v }
                  update({ phases })
                }} />
                <button
                  onClick={() => update({ phases: section.phases.filter((_, j) => j !== i) })}
                  className="text-xs text-red-400 hover:text-red-600 col-span-2"
                >Remove Phase</button>
              </div>
            ))}
            <button
              onClick={() => update({ phases: [...section.phases, { phase: String(section.phases.length + 1), title: '', description: '', duration: '' }] })}
              className="text-sm text-brand-500 hover:text-brand-700"
            >+ Add Phase</button>
          </>
        )}

        {section.type === 'about' && (
          <>
            <Field label="Section Heading" value={section.heading} onChange={(v) => update({ heading: v })} />
            <TextArea label="Bio" value={section.bio} onChange={(v) => update({ bio: v })} />
            <Field
              label="Skills (comma-separated)"
              value={section.skills.join(', ')}
              onChange={(v) => update({ skills: v.split(',').map((s) => s.trim()).filter(Boolean) })}
            />
          </>
        )}

        {section.type === 'cta' && (
          <>
            <Field label="Heading" value={section.heading} onChange={(v) => update({ heading: v })} />
            <Field label="Subheading" value={section.subheading} onChange={(v) => update({ subheading: v })} />
            <Field label="Button Text" value={section.buttonText} onChange={(v) => update({ buttonText: v })} />
            <Field label="Your Email" value={section.email} onChange={(v) => update({ email: v })} />
          </>
        )}
      </div>
    </div>
  )
}

function Field({ label, value, onChange, type = 'text' }: {
  label: string; value: string; onChange: (v: string) => void; type?: string
}) {
  return (
    <div>
      <label className="text-xs text-gray-500 block mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-brand-500"
      />
    </div>
  )
}

function TextArea({ label, value, onChange }: {
  label: string; value: string; onChange: (v: string) => void
}) {
  return (
    <div>
      <label className="text-xs text-gray-500 block mb-1">{label}</label>
      <textarea
        value={value}
        rows={4}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-brand-500 resize-none"
      />
    </div>
  )
}
