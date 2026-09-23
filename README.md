# Yashvant Soni - Senior Staff Developer Portfolio

A modern, production-ready, dark/light mode personal portfolio website for **Yashvant Soni (Full Stack MERN Developer)** built using React.js, Vite, Tailwind CSS, Framer Motion, and EmailJS.

---

## 📁 1. Folder Structure

```
portfolia/
├── public/
│   ├── assets/               # Generated project thumbnails & avatar graphics
│   ├── favicon.svg           # Custom branded SVG favicon
│   ├── resume.pdf            # Sample PDF resume file
│   ├── robots.txt            # Search engine crawler instructions
│   └── sitemap.xml           # XML Sitemap for SEO indexing
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx    # Sticky glassmorphism navbar & mobile menu
│   │   │   └── Footer.jsx    # Footer with quick links & social icons
│   │   ├── sections/
│   │   │   ├── Hero.jsx      # Hero with typewriter effect & stats cards
│   │   │   ├── About.jsx     # Journey timeline & fun facts
│   │   │   ├── Skills.jsx    # Categorized skills with animated progress bars
│   │   │   ├── Projects.jsx  # Filterable project grid showcase
│   │   │   ├── ProjectModal.jsx # Detailed modal for feature breakdown
│   │   │   ├── Experience.jsx # Internship timeline & responsibilities
│   │   │   ├── Education.jsx # Academic degree & distinction cards
│   │   │   ├── Certifications.jsx # Verified credential cards
│   │   │   ├── ResumeSection.jsx # Interactive resume preview & download
│   │   │   └── Contact.jsx   # Form validation & EmailJS integration
│   │   └── ui/
│   │       ├── SectionHeader.jsx # Reusable section title component
│   │       ├── ThemeToggle.jsx # Dark / Light mode toggle switch
│   │       ├── ScrollProgress.jsx # Top scroll indicator bar
│   │       ├── ScrollToTop.jsx # Floating back-to-top action button
│   │       ├── LoadingScreen.jsx # Developer branded initial screen loader
│   │       └── Modal.jsx     # Accessible glassmorphic popup modal
│   ├── context/
│   │   └── ThemeContext.jsx  # Dark/Light theme provider with localStorage
│   ├── data/
│   │   └── portfolioData.js  # CENTRAL DATA FILE - All content stored here
│   ├── hooks/
│   │   └── useActiveSection.js # Scroll spy active section hook
│   ├── pages/
│   │   ├── Home.jsx          # Main landing page assembling all sections
│   │   └── NotFound.jsx      # Custom developer 404 error page
│   ├── styles/
│   │   └── index.css         # Tailwind directives & glassmorphic styles
│   ├── App.jsx               # App wrapper with lazy loading & router
│   └── main.jsx              # React DOM mounting entrypoint
├── index.html                # Main HTML with SEO meta tags & OpenGraph
├── tailwind.config.js        # Tailwind CSS design system & custom colors
├── postcss.config.js         # PostCSS configuration
├── vite.config.js            # Vite build configuration
├── vercel.json               # SPA route rewrite rule for Vercel
└── package.json              # Dependencies & scripts
```

---

## ⚡ 2. Installation Steps

1. **Clone the repository or navigate to project directory**:
   ```bash
   cd portfolia
   ```

2. **Install project dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

---

## 🔑 3. Environment Variables

Create a `.env` file in the root directory if you want to connect your live EmailJS account:

```env
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

*Note: If no `.env` credentials are defined, the contact form operates in a simulated submission mode with realistic success toasts and celebration confetti.*

---

## 🏗️ 4. Build Instructions

To test or generate the production bundle:

```bash
npm run build
```

This compiles optimized assets into the `dist/` directory.

To preview the built bundle locally:
```bash
npm run preview
```

---

## 🚀 5. Deployment Steps for Vercel

### Option A: Via Vercel CLI
1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```
2. Run deployment:
   ```bash
   vercel
   ```
3. Follow CLI prompts to select your scope and project settings.

### Option B: Via GitHub & Vercel Dashboard
1. Push your repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/your-username/yashvant-soni-portfolio.git
   git push -u origin main
   ```
2. Log into [Vercel Dashboard](https://vercel.com).
3. Click **"Add New"** -> **"Project"** -> Import your GitHub repository.
4. Framework Preset will be automatically detected as **Vite**.
5. Add any Environment Variables if using live EmailJS keys.
6. Click **"Deploy"**.

---

## 💡 6. Suggestions for Future Improvements

1. **Blog CMS Integration**: Connect `portfolioData.js` or external Headless CMS (like Sanity or Hashnode API) to dynamically fetch blog posts.
2. **Interactive 3D Elements**: Incorporate `@react-three/fiber` / `@react-three/drei` for interactive 3D hero canvas models (e.g. 3D globe or developer desk setup).
3. **GitHub API Live Metrics**: Fetch live commit activity and repository stars directly using GitHub GraphQL API.
4. **Multi-language Support (i18n)**: Add `react-i18next` for switching between English, Hindi, and other regional languages.
