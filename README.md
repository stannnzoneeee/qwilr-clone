# Qwilr Clone

**Type:** Full-Stack Web Application
**Status:** Active
**Stack:** Next.js 14, TypeScript, Tailwind CSS, MongoDB
**Created:** 2026-03-11

## Description

A self-hosted Qwilr alternative for creating and sending beautiful, interactive proposals to clients. Proposals are shareable via a unique link, clients can accept online, and Stan gets view tracking.

## Features

- Proposal builder with modular sections (cover, text, services, pricing, timeline, about, CTA)
- Unique shareable link per proposal (`/p/[slug]`)
- Client-facing view with Accept button
- View count tracking
- Dashboard to manage all proposals
- Status tracking: Draft / Sent / Accepted / Declined
- Export proposals as standalone HTML

## Getting Started

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env.local
# Add your MongoDB connection URI to .env.local

# Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
  page.tsx                   # Dashboard — list all proposals
  proposals/
    new/page.tsx             # Create new proposal
    [id]/edit/page.tsx       # Edit existing proposal
  p/[slug]/page.tsx          # Public proposal view (shareable)
  api/
    proposals/route.ts       # GET all, POST new
    proposals/[id]/route.ts  # GET, PUT, DELETE one
    proposals/[id]/accept/   # POST — client accepts
    proposals/[id]/view/     # POST — increment view count
components/
  builder/                   # Proposal builder UI
  proposal/                  # Public proposal view components
  proposal/sections/         # Individual section renderers
  ui/                        # Shared UI components
  dashboard/                 # Dashboard components
lib/
  mongodb.ts                 # DB connection
  models/Proposal.ts         # Mongoose model
  utils.ts                   # Helpers (slug gen, formatting)
types/
  proposal.ts                # TypeScript interfaces
```

## Environment Variables

```
MONGODB_URI=mongodb+srv://...
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

## Roadmap

- [ ] PDF export
- [ ] Email notification when client accepts
- [ ] Custom branding per proposal
- [ ] Auth (login to protect dashboard)
- [ ] Proposal templates
