import mongoose, { Schema, model, models } from 'mongoose'

const SectionSchema = new Schema({}, { strict: false, _id: false })

const ProposalSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    status: {
      type: String,
      enum: ['draft', 'sent', 'accepted', 'declined'],
      default: 'draft',
    },
    clientName: { type: String, required: true },
    clientCompany: { type: String, default: '' },
    clientEmail: { type: String, default: '' },
    sections: { type: [SectionSchema], default: [] },
    viewCount: { type: Number, default: 0 },
    acceptedAt: { type: Date, default: null },
    acceptedBy: { type: String, default: null },
  },
  { timestamps: true }
)

export const ProposalModel =
  models.Proposal ?? model('Proposal', ProposalSchema)
