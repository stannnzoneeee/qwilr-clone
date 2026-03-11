import type { AboutSection as AboutSectionType } from '@/types/proposal'

export default function AboutSection({ section }: { section: AboutSectionType }) {
  return (
    <section className="py-20 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">{section.heading}</h2>
        <p className="text-gray-600 leading-relaxed text-lg mb-8">{section.bio}</p>
        <div className="flex flex-wrap gap-2 justify-center">
          {section.skills.map((skill, i) => (
            <span key={i} className="bg-brand-50 text-brand-700 text-sm font-medium px-3 py-1.5 rounded-full border border-brand-100">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
