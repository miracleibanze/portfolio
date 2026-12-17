This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

**Live preview** [Ibanze Miracle](https://ibanze-miracle.vercel.app)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Portfolio admin and contact messages

Copy `.env.example` to `.env.local`, then configure these server-only settings:

```env
ADMIN_PASSWORD=your-strong-admin-password
ADMIN_SESSION_SECRET=your-random-secret-at-least-32-characters
MONGODB_URI=mongodb://127.0.0.1:27017
MONGODB_DB=Portfolio
```

Generate a session secret with
`node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`.
Use your MongoDB Atlas connection string for `MONGODB_URI` when using Atlas.
The admin dashboard at `/admin` lets you edit profile details, project case
studies (full descriptions, problems solved, skills used, and links), skill
details (descriptions, problems solved, highlights, and related projects),
strengths, and contact links. Project cards and skill entries link to their
individual detail pages. The homepage loads summary fields; each detail page
loads the complete record it displays. The public contact form submits to
`/api/contact`; submissions appear in the dashboard inbox.

Project images can be uploaded, replaced, or deleted from the admin dashboard.
JPEG, PNG, and WebP files up to 2 MB are stored as base64 data URL strings in
the `ProjectImages` MongoDB collection, keyed by project ID. Projects without
an image display an inline SVG placeholder.

The admin dashboard also supports uploading a profile photo (JPEG, PNG, or
WebP, up to 2 MB) and a CV (PDF, up to 5 MB). These are stored as base64 data
URL strings in the `PortfolioAssets` MongoDB collection and replace the saved
profile URLs while uploaded. Deleting an upload restores its saved URL.

`lib/constants.ts` provides the initial portfolio content. On first database
access, it seeds a MongoDB `portfolio` document from these constants; later
reads and admin edits use MongoDB. Portfolio data is modeled in
`models/Portfolio.ts`, and incoming messages are stored separately through
`models/ContactMessage.ts`. The MongoDB connection is reused between requests.
If MongoDB cannot be reached, public portfolio pages and the portfolio API
serve the built-in constants instead. Admin mode becomes read-only, and contact
submissions are not reported as saved while storage is unavailable.

## Design and glass effects

The public portfolio applies relevant principles from Apple's public
[Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/):
clear information hierarchy, legible contrast, consistent spacing, 44px
interactive targets, safe-area-aware layout, visible keyboard focus, and
respect for reduced-motion, reduced-transparency, and high-contrast settings.
This adapts those principles to the portfolio rather than copying iOS screens
or assets.

Glass panels use a translucent tint, backdrop blur, a fine highlight, and a
solid high-contrast fallback. The portrait and navigation use
[`liquid-glass-react`](https://www.npmjs.com/package/liquid-glass-react) (MIT)
for liquid refraction. Its displacement effect is partially supported in
Safari and Firefox; keep the effect modest for mobile performance.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
