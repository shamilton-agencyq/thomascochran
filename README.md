# Tom Cochran - Personal Website

A professional personal branding website built with Next.js, Sanity CMS, and Tailwind CSS.

## Tech Stack

- **Next.js 14+** - React framework with App Router
- **Sanity** - Headless CMS for content management
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Accessible component primitives
- **TypeScript** - Type-safe development

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Sanity

1. Create a new Sanity project at [sanity.io/manage](https://www.sanity.io/manage)
2. Copy your Project ID
3. Create a `.env.local` file with your Sanity credentials:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### 4. Access Sanity Studio

Navigate to [http://localhost:3000/studio](http://localhost:3000/studio) to manage content.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   └── studio/             # Embedded Sanity Studio
├── components/
│   ├── ui/                 # shadcn/ui components
│   └── sections/           # Page section components
├── lib/
│   └── sanity/             # Sanity client & queries
├── sanity/
│   └── schemas/            # Sanity content schemas
└── public/
    └── images/             # Static assets
```

## Content Schemas

- **Site Settings** - Site title, hero quote, contact email, copyright
- **About** - Biography with rich text
- **Services** - Who I Work With items
- **Workplaces** - Where I've Worked entries
- **Speaking Locations** - Where I've Spoken locations

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET`
4. Deploy

### Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Your Sanity project ID |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset (default: production) |

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Run production build locally
npm run start

# Type check
npx tsc --noEmit

# Lint
npm run lint
```

## License

Private - All rights reserved.
