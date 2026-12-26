# Freelance Portfolio (React + TypeScript)

A responsive, dark professional portfolio built with Vite, React, TypeScript and plain CSS.

## 1. Requirements
- Node.js 20.19+ or 22.12+
- npm

## 2. Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## 3. Build for production
```bash
npm run build
npm run preview
```
The production site is generated in `dist/`.

## 4. Personalize before publishing
Open `src/App.tsx` and update:
- `EMAIL` to your real professional email.
- LinkedIn and GitHub profile links in the contact section.
- The About section with your confirmed experience.
- Project descriptions and links with real deployed demos and repositories.

The three projects currently shown are portfolio demonstration concepts, not claims of completed client work. Keep them labelled as demos until you have built and deployed them.

## 5. Contact form
The contact form currently uses `mailto:`. It opens the visitor's default email application and does not store submissions.
For a form that submits without opening an email app, connect a provider such as Formspree or your own backend. Do not put private API keys in frontend code.

## 6. Deploy to Vercel
1. Push this project to a GitHub repository.
2. Sign in at https://vercel.com/ and import the repository.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

## 7. Deploy to Netlify
1. Push this project to GitHub.
2. Import the repository at https://app.netlify.com/.
3. Build command: `npm run build`.
4. Publish directory: `dist`.
5. Deploy.

## 8. Before sharing with clients
- Replace all placeholders.
- Add only genuine project screenshots, repositories and live demos.
- Test the mobile layout.
- Test all links and the contact form.
- Add a privacy policy if you later collect/store visitor data.


## Personal brand
- Brand: Dilip Kumar
- Domain idea: dilipdevstudio.com (registration availability not verified)
- Tagline: Building Digital Experiences That Matter.
- Logo direction: DK monogram, navy background, lime accent.
- Palette: Navy `#0B1220`, lime `#A6F36B`, white `#FFFFFF`, slate `#98A5B8`.
- Typography: Space Grotesk headings, DM Sans body, system monospace for code.
- Replace the placeholder email and social links in `src/App.tsx` before publishing.
