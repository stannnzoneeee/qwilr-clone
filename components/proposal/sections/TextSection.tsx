import type { TextSection as TextSectionType } from '@/types/proposal'

export default function TextSection({ section }: { section: TextSectionType }) {
  return (
    <section className="py-20 px-6">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">{section.heading}</h2>
        <div className="text-gray-600 leading-relaxed whitespace-pre-wrap">{section.body}</div>
      </div>
    </section>
  )
}
