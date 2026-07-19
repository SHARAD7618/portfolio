# Sharad Tiwari - Developer Portfolio

A premium, interactive, 3D developer portfolio website built using React, Vite, Tailwind CSS, Framer Motion, and React Three Fiber.

---

## 🚀 How to Run Locally (Local Setup)

1. Open your terminal in this directory (`C:\Users\hp\.gemini\antigravity\scratch\sharad-portfolio`).
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

---

## 🌐 Deploy to GitHub (GitHub par Upload aur Link Kaise banaye)

Aap is portfolio ko **Vercel** ya **GitHub Pages** par free me deploy kar sakte hain.

### Option 1: Deploy to Vercel (Sabse Aasan & Recommended)
Vercel par single page apps directly bina configuration ke deploy ho jaati hain.

1. **GitHub Repository Banaye:**
   - GitHub par login karein aur ek new repository banaye (e.g. `sharad-portfolio`).
2. **Git Initialize aur Push Karein:**
   Aapne terminal me ye commands run karein:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/sharad-portfolio.git
   git push -u origin main
   ```
   *(Note: `YOUR_GITHUB_USERNAME` ki jagah apna username dalein).*
3. **Vercel Par Import Karein:**
   - [Vercel](https://vercel.com/) par account banayein aur "Add New Project" par click karein.
   - Apni GitHub Repository select karein aur click **Import**.
   - Deployment options me default settings rehne dein aur click **Deploy**.
   - 1 minute me aapka live link generate ho jayega!

---

### Option 2: Deploy to GitHub Pages (GitHub Pages link)

Agar aap custom domain ya direct GitHub Pages use karna chahte hain:

1. **`vite.config.js` Update Karein:**
   Vite project ko subdirectory me host karne ke liye `base` path configure karna padta hai. `vite.config.js` file me `base: "/sharad-portfolio/"` add karein:
   ```javascript
   export default defineConfig({
     base: "/sharad-portfolio/", // Repository name matches here
     plugins: [react(), tailwindcss()],
   })
   ```
2. **GitHub Pages Package Install Karein:**
   ```bash
   npm install gh-pages --save-dev
   ```
3. **`package.json` me Scripts Add Karein:**
   `package.json` me `"scripts"` block ke andar ye lines add karein:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
4. **Deploy Command Run Karein:**
   Terminal me ye command run karein:
   ```bash
   npm run deploy
   ```
   Ye command project ko build karegi aur automatic `gh-pages` branch par push karke live link generate kar degi! Aapka link hoga:
   `https://YOUR_GITHUB_USERNAME.github.io/sharad-portfolio/`

---

## 🛠️ Tech Stack Used
- **React.js & Vite**
- **Tailwind CSS v4** (Utility-first styling with modern css theme features)
- **React Three Fiber & Drei** (Interactive 3D atoms, crystals, and shapes in Hero section)
- **Framer Motion** (Smooth hover effects and scroll transitions)
- **Lucide Icons** (Clean, high-fidelity UI icons)
- **EmailJS** (Direct email messaging capability in the contact form)
