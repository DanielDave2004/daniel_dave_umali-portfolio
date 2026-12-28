<div align="center">

# Daniel Dave Umali

**Computer Science Student · Full-Stack Developer**

[Live Portfolio](https://danieldaveumali.vercel.app) &nbsp; · &nbsp; [Projects](https://danieldaveumali.vercel.app/projects) &nbsp; · &nbsp; [Résumé](public/Daniel_Dave_Umali_Resume.pdf) &nbsp; · &nbsp; [LinkedIn](https://www.linkedin.com/in/danieldavemumali/)

![Next.js](https://img.shields.io/badge/Next.js-16-171717?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vercel](https://img.shields.io/badge/Hosted_on-Vercel-171717?style=flat-square&logo=vercel)

</div>

I build web applications and offline Android apps. This repository contains the source for my personal portfolio, including six projects, my academic work, and a portfolio assistant that answers questions about my experience.

## Project gallery

<p align="center">
  <a href="https://greenway-candelaria.vercel.app"><img width="32%" src="public/projects/greenway.webp" alt="GreenWay waste collection dashboard"></a>
  <a href="https://idframe-studio-web.pages.dev"><img width="32%" src="public/projects/idframe.webp" alt="IDFrame Studio photo editor"></a>
  <a href="https://knovara-web.vercel.app"><img width="32%" src="public/projects/knovara.webp" alt="Knovara student workspace"></a>
  <br>
  <a href="https://notefy-android.vercel.app/"><img width="32%" src="public/projects/notefy.webp" alt="Notefy notes grid"></a>
  <a href="https://music-vault-android.vercel.app/#how-it-works"><img width="32%" src="public/projects/music-vault.webp" alt="Music Vault audio library"></a>
  <a href="https://mytube-android.vercel.app/"><img width="32%" src="public/projects/mytube.webp" alt="MyTube video library"></a>
</p>

| Project | What I worked on | Technology | Links |
| --- | --- | --- | --- |
| **GreenWay** | Researched collection workflows in Candelaria, tested the web and mobile apps, and documented the system for our thesis. | React, React Native, Node.js | [Demo](https://greenway-candelaria.vercel.app) · [Code](https://github.com/jztn-zw/Greenway-Candelaria) |
| **IDFrame Studio** | Built tools for framing portraits and exporting printable ID photo sheets. | React, FastAPI, Cloudflare Workers AI | [Demo](https://idframe-studio-web.pages.dev) · [Code](https://github.com/DanielDave2004/idframe-studio) |
| **Knovara** | Built a document library that turns study materials into quizzes with explanations and score tracking. | React, FastAPI, Supabase | [Demo](https://knovara-web.vercel.app) · [Code](https://github.com/DanielDave2004/knovara) |
| **Notefy** | Added rich-text editing, note locking, and offline backups. | Flutter, Dart | [Android](https://notefy-android.vercel.app/) · [Code](https://github.com/DanielDave2004/notefy) |
| **Music Vault** | Built a local music library with playlists, background playback, and metadata editing. | Flutter, Dart | [Android](https://music-vault-android.vercel.app/#how-it-works) · [Code](https://github.com/DanielDave2004/music_vault) |
| **MyTube** | Built folder navigation and playback controls for videos stored on Android. | Flutter, Dart | [Android](https://mytube-android.vercel.app/) · [Code](https://github.com/DanielDave2004/mytube) |

## Inside the portfolio

- **Project directory** — Search by technology or feature, filter by category, and review each project’s features, tech stack, and my contributions.
- **AI Portfolio Assistant** — Ask about projects, skills, education, or OJT availability. Gemini selects relevant facts from the portfolio. Common questions also work without an API key.
- **Profile and activity** — View the résumé, achievements, and GitHub contribution calendar in light or dark mode.
- **Contact and games** — Send a message through the contact form or try one of four browser games.

## Run locally

Use **Node.js 20.9 or newer** and npm. The portfolio pages run without credentials.

```bash
git clone https://github.com/DanielDave2004/daniel_dave_umali-portfolio.git
cd daniel_dave_umali-portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). If you downloaded the ZIP, open the extracted project folder and start with `npm ci`.

<details>
<summary><strong>Configure email, GitHub activity, and Gemini</strong></summary>

Create `.env.local` beside `package.json`. Add only the values needed for each integration, then restart the development server.

| Feature | Variables | Setup |
| --- | --- | --- |
| Contact form | `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` | Use a verified Resend sender and the inbox that should receive messages. |
| Contribution calendar | `GITHUB_TOKEN` | Provide a token that can read the contribution calendar through GitHub GraphQL. |
| Assistant | `GEMINI_API_KEY`, `GEMINI_MODEL` | Set the API key and model ID together to enable Gemini fact selection. |
| Site metadata | `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GOOGLE_VERIFICATION` | Override the canonical site URL or supply the Google verification token. |

Keep API keys and tokens server-side. Never commit `.env.local` or prefix secrets with `NEXT_PUBLIC_`.

</details>

<details>
<summary><strong>Update content and media</strong></summary>

| To change | Edit |
| --- | --- |
| Profile, education, skills, and project details | [portfolio.ts](src/data/portfolio.ts) |
| Three featured projects | [site-content.ts](src/data/site-content.ts) |
| Assistant facts and local answers | [assistant-facts.ts](src/data/assistant-facts.ts) |
| Project thumbnails and galleries | [public/projects](public/projects) and the corresponding paths in [portfolio.ts](src/data/portfolio.ts) |
| Certificates and competition images | [public/certificates](public/certificates) and the achievement entries in [portfolio.ts](src/data/portfolio.ts) |
| Résumé PDF and download name | [public](public) and [resume.ts](src/data/resume.ts) |

Use 16:9 WebP thumbnails for consistent project cards. Gallery entries can stay empty until screenshots are available.

</details>

<details>
<summary><strong>Build and deploy on Vercel</strong></summary>

Run `npm run typecheck` for TypeScript checks, `npm run lint` for ESLint, and `npm run build` for the production build. Run `npm start` to preview the build locally.

Import the repository into Vercel as a Next.js project. Keep the server routes enabled for contact, GitHub activity, and the assistant. Add the required environment variables to the target environment and redeploy after changing them.

If contact delivery fails, check the logs for `/api/contact`. A missing configuration can return HTTP 503. For sender errors, confirm the sending domain is verified in Resend.

</details>

---

<div align="center">

**Daniel Dave Umali** &nbsp; · &nbsp; [GitHub](https://github.com/DanielDave2004) &nbsp; · &nbsp; [Get in touch](https://danieldaveumali.vercel.app/contact)

</div>
