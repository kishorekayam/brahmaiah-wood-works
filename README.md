#  Brahmaiah Achari Wood Works

Official website for **Brahmaiah Achari Wood Works** — Premium wood craftsmanship in Tirupati, Andhra Pradesh.

##  Getting Started (Local Setup)

### Prerequisites
- [Node.js](https://nodejs.org/) v16 or higher
- npm (comes with Node.js)

### Step 1 — Install dependencies
```bash
npm install
```

### Step 2 — Start the development server
```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

##  Build for Production
```bash
npm run build
```
This creates an optimised `build/` folder ready to deploy.

---

##  Deploy to Vercel

### Option A — Vercel CLI (recommended)
```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to your Vercel account
vercel login

# Deploy (from project root)
vercel

# For production deployment
vercel --prod
```

### Option B — Vercel Dashboard (drag & drop)
1. Run `npm run build`
2. Go to [vercel.com](https://vercel.com) → New Project
3. Drag and drop the `build/` folder

### Option C — Connect GitHub (auto-deploy)
1. Push this repo to GitHub (see below)
2. Go to [vercel.com](https://vercel.com) → New Project → Import Git Repository
3. Select your repo → Deploy
4. Every push to `main` auto-deploys!

---

##  Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit: Brahmaiah Achari Wood Works website"

# Create a repo on github.com then:
git remote add origin https://github.com/YOUR_USERNAME/brahmaiah-wood-works.git
git branch -M main
git push -u origin main
```

---

##  Project Structure
```
brahmaiah-wood-works/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js / Header.css
│   │   ├── Hero.js / Hero.css
│   │   ├── About.js / About.css
│   │   ├── Gallery.js / Gallery.css
│   │   ├── Contact.js / Contact.css
│   │   └── Footer.js / Footer.css
│   ├── App.js / App.css
│   ├── index.js
│   └── index.css
├── vercel.json
├── package.json
└── README.md
```

---

##  Store Info
- **Address:** 7-41, Janardhan Colony, Near Sai Sree High School, Vidya Nagar Colony, Tirupati Rural, Tirupati, Andhra Pradesh – 517502
- **Hours:** Monday – Saturday, 8 AM – 7 PM
