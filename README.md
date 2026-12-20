# Jyoti Agarwal — Premium 3D Portfolio

Personal portfolio for job applications and freelance client work. The site presents full-stack development, UI/UX, graphic design, digital marketing, social media and content work, with live project links visitors can open.

## Live projects

These two sites are live and featured on the portfolio:

| Project | Live URL |
| --- | --- |
| Milieu Solar | [https://milieu.com.my/](https://milieu.com.my/) |
| Venue Marketplace | [https://venuemarketplace.com/](https://venuemarketplace.com/) |

`https://milieusolar.com/` opens the same Milieu Solar site.

Other published work is listed in `src/data/projects.ts`, including Disruptive Doctors at [https://disruptive-doctors.com/](https://disruptive-doctors.com/).

## Stack

- React 19, Vite and TypeScript
- Three.js, React Three Fiber and Drei
- GSAP with ScrollTrigger
- Framer Motion
- Tailwind CSS
- React Router
- Lucide React
- FormSubmit for free Gmail delivery

## Run locally

```bash
npm install
npm run dev
```

The dev server runs at `http://127.0.0.1:5173/` when started with the default Vite host, or at the URL Vite prints.

## Production build

```bash
npm run build
npm run preview
```

Lint with:

```bash
npm run lint
```

## Pages

- `/` — home, freelance delivery, about, education, skills, experience, projects, services, process and contact
- `/work/:slug` — project detail page with a live website link

## Content

Edit site copy, contact details, education and experience in `src/data/site.ts`.

Edit projects in `src/data/projects.ts`. Each project can include a live URL, optional GitHub URL, preview image and detail notes.

Skills live in `src/data/skills.ts`. Services live in `src/data/services.ts`.

## Portrait

The hero uses `public/images/jyoti-agarwal.jpg` and `public/images/jyoti-agarwal-face.jpg`. The navbar and About section use the JA monogram.

## Resume

Download Resume uses:

```text
public/resume.pdf
```

The button checks that the file exists and is served as a PDF.

## Contact form

The form validates every field and sends the message to Gmail through FormSubmit. This is free and needs no paid email plan.

Messages go to `freelancing.jyoti@gmail.com`, with a copy to `jyotiagarwal.dev@gmail.com`.

The first submission sends a FormSubmit confirmation email. Open that Gmail inbox, including spam, and click the activation link. After that, later form messages arrive in Gmail.

The form reports success only after FormSubmit confirms delivery. Visitors can also write on WhatsApp.

## WhatsApp

The site already uses `917417410098`. To override it, add the number to `.env`:

```text
VITE_WHATSAPP_NUMBER=917417410098
```

## Deploy

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- `netlify.toml` already includes SPA redirects.

### Vercel

- Framework: Vite
- `vercel.json` already includes SPA rewrites.

After deployment, update `public/sitemap.xml` and the Open Graph URLs in `index.html` with the live portfolio domain if you want absolute links.

## Project notes

- Segwitz roles match the resume: Frontend Engineer Intern, then Frontend Engineer.
- 10th and 12th schooling is K.V. Public School, Meerut.
- Experience is shown as 1+ year.
- Social reach on the site is LinkedIn 3k+ connections, Facebook 5k+, and Instagram `ai.by.jyoti`.
- Venue Marketplace is listed as a live site. No tech stack is claimed for it in the project data.
