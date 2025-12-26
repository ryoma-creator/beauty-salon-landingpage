# Beauty Salon Landing Page

Modern, responsive landing page for beauty salon template sales built with Next.js 14.

## Features
- Next.js 14 + TypeScript
- Tailwind CSS
- Fully responsive
- Multi-language support (EN/JP)
- Stripe payment integration
- Landing page optimized for template sales

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Then edit `.env.local` and add your Stripe keys and application URL.
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open browser: http://localhost:3001

**Note**: The dev server runs on port 3001 by default. If you want to use port 3000, run `npm run dev:3000` instead.

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here

# Application URL
NEXT_PUBLIC_URL=http://localhost:3001
```

For production, update `NEXT_PUBLIC_URL` to your production domain.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home/Landing page
│   ├── buy/                # Purchase page (Stripe checkout)
│   ├── success/             # Payment success page
│   ├── api/
│   │   ├── checkout/       # Stripe checkout API
│   │   └── download/       # Download API
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # Sidebar navigation
│   ├── Footer.tsx          # Footer component
│   ├── Hero.tsx            # Hero section
│   ├── Announcement.tsx   # Announcement section
│   └── ...                 # Other components
├── contexts/
│   └── LanguageContext.tsx # Language context
├── lib/
│   └── i18n.ts            # Translation files
└── public/
    └── images/            # Image files
```

## Customization

### Change Colors
Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    DEFAULT: "#8b6f7d", // Main color
  },
}
```

### Change Text
Edit files in `lib/i18n.ts`:

```typescript
export const translations = {
  ja: {
    menu: {
      services: 'メニュー',
      gallery: 'スタイル',
      reservation: '予約',
    },
    // ... more translations
  },
  en: {
    // ... English translations
  },
}
```

### Change Images
Replace files in `public/images/`:
- `hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg` - Background images
- `gallery-*.jpg` - Gallery images
- `woman-1274056_1920.jpg` - Stylist image

### Custom Breakpoints
This template uses custom breakpoints defined in `tailwind.config.ts`:
- `xs: 600px`
- `sm-custom: 700px`
- `md-custom: 900px`
- `lg-custom: 1000px`

## Build

Build for production:

```bash
npm run build
```

Start production server:

```bash
npm start
```

## Git Setup

### Initialize Git Repository

1. Initialize Git (if not already done):
   ```bash
   git init
   ```

2. Add all files:
   ```bash
   git add .
   ```

3. Create initial commit:
   ```bash
   git commit -m "Initial commit: Beauty salon landing page"
   ```

### Connect to GitHub

1. Create a new repository on GitHub (do not initialize with README)

2. Connect your local repository:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git branch -M main
   git push -u origin main
   ```

## Deployment

### Deploy to Vercel

1. **Via GitHub (Recommended)**:
   - Push your code to GitHub (see Git Setup above)
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Add environment variables in Vercel dashboard:
     - `STRIPE_SECRET_KEY`
     - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
     - `NEXT_PUBLIC_URL` (your Vercel domain)
   - Click "Deploy"

2. **Via Vercel CLI**:
   ```bash
   npm i -g vercel
   vercel
   ```
   Follow the prompts and add environment variables when asked.

3. **Automatic Deployments**: Vercel will automatically deploy on every push to the main branch.

## Development

### Available Scripts

- `npm run dev` - Start development server on port 3001
- `npm run dev:3000` - Start development server on port 3000
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## License
Single use license. One purchase = one website.
