export type ProposalStatus = 'draft' | 'sent' | 'accepted' | 'declined'

export type SectionType =
  | 'cover'
  | 'text'
  | 'services'
  | 'pricing'
  | 'timeline'
  | 'about'
  | 'cta'

export interface ServiceItem {
  icon: string
  title: string
  description: string
}

export interface PricingItem {
  label: string
  description: string
  amount: number
}

export interface TimelinePhase {
  phase: string
  title: string
  description: string
  duration: string
}

export interface CoverSection {
  type: 'cover'
  title: string
  subtitle: string
  senderName: string
  senderBrand: string
  clientName: string
  clientCompany: string
  validDays: number
}

export interface TextSection {
  type: 'text'
  heading: string
  body: string
}

export interface ServicesSection {
  type: 'services'
  heading: string
  items: ServiceItem[]
}

export interface PricingSection {
  type: 'pricing'
  heading: string
  items: PricingItem[]
  note: string
}

export interface TimelineSection {
  type: 'timeline'
  heading: string
  phases: TimelinePhase[]
}

export interface AboutSection {
  type: 'about'
  heading: string
  bio: string
  skills: string[]
}

export interface CTASection {
  type: 'cta'
  heading: string
  subheading: string
  buttonText: string
  email: string
}

export type Section =
  | CoverSection
  | TextSection
  | ServicesSection
  | PricingSection
  | TimelineSection
  | AboutSection
  | CTASection

export interface Proposal {
  _id: string
  slug: string
  title: string
  status: ProposalStatus
  clientName: string
  clientCompany: string
  clientEmail: string
  sections: Section[]
  viewCount: number
  acceptedAt: string | null
  acceptedBy: string | null
  createdAt: string
  updatedAt: string
}

export type CreateProposalInput = Omit<
  Proposal,
  '_id' | 'slug' | 'viewCount' | 'acceptedAt' | 'acceptedBy' | 'createdAt' | 'updatedAt'
>
