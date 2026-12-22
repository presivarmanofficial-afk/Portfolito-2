# Sangeetha K. — Portfolio

A responsive Next.js portfolio with a unified ivory, charcoal, and lavender design.

## Local development

Install a current Node.js LTS release and run:

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Checks

```bash
npm run typecheck
npm run build
npx playwright test
```

The browser tests use Microsoft Edge and start the production server on port 4173. Run the build first.

## Updating content

Edit `src/data/portfolio.ts` for personal information, projects, and skills. To add a real profile photograph, place an optimized image in `public/images` and set `profileImage` to its public path, such as `/images/profile.webp`. The abstract artwork is shown until a photograph is supplied.

## Vercel deployment

Import the repository into Vercel and select the Next.js framework preset. Use `npm run build` as the build command. No environment variables are required. Review the supplied contact details before publishing. Deployment requires separate authorization.
