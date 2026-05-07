# Harshit Dayani — Portfolio

A premium, fully animated portfolio built with **React + TypeScript + Vite + Framer Motion**.

---

## 🗂 Folder Structure

```
harshit-portfolio/
├── public/
│   ├── favicon.svg
│   └── Harshit_Dayani_Resume.pdf   ← Place your resume PDF here
├── src/
│   ├── components/
│   │   ├── Cursor.tsx
│   │   ├── Loader.tsx
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── index.ts          ← All portfolio content lives here
│   ├── hooks/
│   │   ├── useCursor.ts
│   │   └── useReveal.ts
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## 🚀 Local Development

### Prerequisites
- Node.js 18+ 
- npm 9+

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:5173
```

---

## 🏗 Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder, ready to deploy.

---

## ☁️ Deploy to Vercel (Recommended — Free)

---

## 🔧 How to Customize Content

**All content is centralized in one file: `src/data/index.ts`**

## 📄 Resume PDF

Place your resume PDF in the `public/` folder and update `PERSONAL.resumeUrl`:
```
public/Harshit_Dayani_Resume.pdf
```
```ts
resumeUrl: '/Harshit_Dayani_Resume.pdf'
```
---

## 🎨 Design Variations (Two Alternatives)

### Variation 1 — Futuristic Terminal
Swap `globals.css` colors to:
- Background: `#000`
- Accent: `#00ff41` (green)
- Font: `JetBrains Mono` (monospace)
- Add scanline overlay effect

### Variation 2 — Minimal Elegant
Swap to:
- Background: `#fafaf8` (cream)
- Text: `#1a1a1a`
- Accent: `#2d2d2d`
- Font: `Cormorant Garamond` (serif display)
- Remove all glass effects, use thin borders

---

Built with ❤️ by Harshit Dayani
