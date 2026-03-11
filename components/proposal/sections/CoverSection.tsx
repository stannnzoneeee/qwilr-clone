import type { CoverSection as CoverSectionType } from '@/types/proposal'
import { formatDate } from '@/lib/utils'
import { addDays } from 'date-fns'

export default function CoverSection({ section }: { section: CoverSectionType }) {
  const validUntil = formatDate(addDays(new Date(), section.validDays))

  return (
    <section className="min-h-screen bg-gradient-to-br from-brand-600 to-brand-700 flex flex-col items-center justify-center text-white px-6 text-center">
      <p className="text-brand-100 text-sm font-medium uppercase tracking-widest mb-6">
        {section.senderBrand} presents
      </p>
      <h1 className="text-5xl font-bold mb-4 max-w-2xl leading-tight">{section.title}</h1>
      <p className="text-brand-100 text-xl mb-12">{section.subtitle}</p>
      <div className="bg-white/10 backdrop-blur rounded-2xl px-8 py-5 text-left space-y-1">
        <p className="text-white/70 text-sm">Prepared for</p>
        <p className="text-white font-semibold text-lg">{section.clientName}</p>
        {section.clientCompany && (
          <p className="text-brand-100">{section.clientCompany}</p>
        )}
      </div>
      <p className="mt-8 text-brand-200 text-sm">
        {formatDate(new Date())} · Valid until {validUntil}
      </p>
    </section>
  )
}
