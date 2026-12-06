# rodelodev.vercel.app

Personal portfolio. Next.js 16, React 19, Tailwind 4, Motion. Static, no backend.

- Copy and data: `lib/content.ts` (rule: no client or talent names in text)
- Case studies: `content/work/<slug>.md`, rendered at `/work/<slug>`
- CV: edit `cv/cv.html`, then `node cv/build.mjs` to regenerate `public/CV.pdf`

```bash
npm install
npm run dev
```
