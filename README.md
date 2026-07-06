# Ganesh Naik Portfolio

Animated React portfolio for Ganesh Naik, built with Vite, React, CSS, Framer Motion, and Lucide icons.

## Features

- Full-bleed animated hero section with custom generated visual asset
- Resume-based sections for profile, experience, projects, skills, certifications, education, and contact
- Downloadable resume from `public/resume/Ganesh_Naik_Resume.pdf`
- Responsive layout for desktop, tablet, and mobile
- GitHub Pages workflow included at `.github/workflows/deploy.yml`

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Push To GitHub

Create an empty repository on GitHub, then run:

```bash
cd /Users/ganesnai/Desktop/GaneshPortfolio
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

## Host Free On GitHub Pages

This project already includes a GitHub Actions workflow for Pages.

1. Push the project to GitHub.
2. Open the repository on GitHub.
3. Go to `Settings` > `Pages`.
4. Under `Build and deployment`, set `Source` to `GitHub Actions`.
5. Push to the `main` branch again, or run the `Deploy portfolio to GitHub Pages` workflow manually from the `Actions` tab.
6. After deployment finishes, GitHub shows the live site URL in `Settings` > `Pages`.

## Manual Deploy Option

If you prefer the `gh-pages` branch method:

```bash
npm run deploy
```

Then set GitHub Pages to deploy from the `gh-pages` branch.
