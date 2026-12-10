# IT Student Portfolio

A responsive portfolio and resume page built with Next.js App Router, React, TypeScript, CSS, and lucide-react.

## Requirements

- Node.js 20.19+, 22.13+, or 24+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To check the project before publishing:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

To run the production build locally, use `npm run start` after `npm run build`.

## Updating portfolio content

- Edit the `projects` and `moreRepositories` arrays in `app/projects.ts` to add or update public repository links. Project cards use verified descriptions and technologies, a status, and a featured flag. Use `screenshotPath` for an image stored under `public/`; set unavailable screenshots and demo URLs to `null`.
- Add only real public contact details and profile URLs. The current contact links are in `app/page.tsx`.
- Project links open in a new tab; demo buttons are shown only when a real demo URL is set.
- Update tour times and photo details in `app/tour-data.ts`. Each photo has an 800px-wide thumbnail for the gallery and a larger image for the viewer; both are bundled from `public/images/tour/`.
- Replace or supplement `app/icon.svg` with a personal icon if desired. Add screenshots to `public/` only when they are available and properly licensed.
- Replace `public/Justin_Bucod_Resume.pdf` when the resume needs updating; `/resume` displays and links to that file.

### Manual GitHub project review

GitHub project reviews are performed only when requested; this portfolio does not monitor repositories continuously or update itself automatically. During a requested review, inspect accessible repositories, compare their contents with `app/projects.ts`, and update the list using verified details. Private repositories are not included.

StockPilot is described as a PHP inventory management system developed with XAMPP and MySQL/MariaDB, including inventory workflows, activity logs, price history, and database triggers. It is not currently listed because no matching public repository was found during this review; add it to the portfolio only after its repository and details can be verified.

## Publishing

Vercel is a straightforward option for this Next.js app:

1. Push the repository to a Git provider.
2. Import the repository in Vercel and keep the detected Next.js framework settings.
3. Use the install and build commands in `vercel.json`. No environment variables are required.
4. Deploy, then add a custom domain in the hosting dashboard if you have one.
5. Before sharing the URL, add real contact and project links and review the published page on mobile and desktop.

Other Node.js hosts can run the same production build with `npm run build` and `npm run start`.
