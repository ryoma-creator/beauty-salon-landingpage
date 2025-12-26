# Beauty Salon Landing Page

A modern, elegant landing page for a beauty salon built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern, elegant design with a sophisticated color palette
- 🌐 Multi-language support (Japanese/English)
- 📱 Fully responsive design
- ⚡ Built with Next.js 14 (App Router)
- 🎯 TypeScript for type safety
- 💅 Tailwind CSS for styling

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── Hero.tsx            # Hero section with slideshow
│   ├── Header.tsx          # Navigation header
│   ├── Problems.tsx        # Concerns section
│   ├── Reasons.tsx         # Why choose us section
│   ├── Voice.tsx           # Customer reviews
│   ├── Services.tsx        # Services menu
│   ├── Gallery.tsx         # Style gallery
│   ├── Stylists.tsx        # Stylist profiles
│   ├── Reservation.tsx     # Reservation section
│   ├── Footer.tsx          # Footer
│   └── ...
├── contexts/
│   └── LanguageContext.tsx # Language context
└── lib/
    ├── constants.ts        # Constants
    └── i18n.ts            # Translations
```

## Deployment

This project is deployed on Vercel. The site automatically deploys on every push to the main branch.

## License

Copyright © 2025 Hair Salon. Built by Ryoma Taguchi
