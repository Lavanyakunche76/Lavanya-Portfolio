# Lavanya Kunche — Signature Portfolio

A cinematic, recruiter-focused React + Vite portfolio with immersive motion, interactive engineering case studies, a keyboard command palette, an optional original ambient soundtrack, and the resume PDF supplied for this build.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Features

- Obsidian visual system with electric violet, ice-blue and silver accents
- Animated generative grid, subtle grain, pointer-reactive ambient lighting, orbital portrait and scanning light
- Scroll progress, section-aware navigation, reveal transitions and interactive 3D project-card tilt
- Four large project artworks and expandable engineering case studies
- Resume PDF included at `public/Lavanya-Kunche-Resume.pdf`, linked from the navigation and hero
- Original ambient background loop at `public/audio/lavanya-ambient-loop.wav`; sound is opt-in because browsers block unsolicited autoplay
- Floating sound control and `Ctrl/⌘ + K` command palette for quick navigation
- Resume-based education, certifications, recognition, internship dates and project performance metrics
- Responsive layout and reduced-motion support

## Resume details included

- AI Engineer Intern, SmartBridge Pvt. Ltd. — May–July 2026
- Backend Engineering Intern, Blackbucks Engineers — May–July 2024
- B.Tech CSE, BVC Engineering College — CGPA 8.5/10
- AgentPilot Studio, RAGForge and Health Insights Agent with the dates and performance improvements stated in the uploaded resume
- Generative AI and Deep Learning (Infosys Springboard), NLP certification, and recognition highlights

## Important before publishing

1. Project covers are AI-generated concept artwork, not screenshots from the deployed applications. Replace them with genuine HD product screenshots for maximum technical credibility.
2. The portrait is AI-assisted artwork based on the supplied reference, not a guarantee of exact facial likeness. Replace it with a high-resolution photo you approve if you want exact identity fidelity.
3. Confirm the deployed project URLs and repository links still work, and make sure each case-study description matches the current code.
4. The resume is the original uploaded PDF. Replace it when you update your resume.
5. Background audio starts only after a visitor presses SOUND OFF / SOUND ON. This is intentional browser-friendly behavior; there is no forced autoplay.
6. Run `npm install` and `npm run build` locally before deployment. Dependency installation timed out in the build environment, so a production build could not be verified here.

## Structure

- `src/main.jsx` — project data, content, navigation, case studies, sound and command palette
- `src/styles.css` — visual design, animation system and responsive behavior
- `public/images/` — portrait and project artwork
- `public/audio/` — original ambient loop
- `public/Lavanya-Kunche-Resume.pdf` — downloadable resume
