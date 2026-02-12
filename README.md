# 💖 Valentine Panda - Interactive Valentine's Day Web App

A cute, playful Valentine's Day web app featuring an adorable white panda that asks you to be their Valentine! Built with Next.js, React, and TypeScript.

## ✨ Features

- 🐼 **Cute Animated Panda Avatar** - A bouncing white panda with a heart on its head
- 💬 **Progressive Question Flow** - Series of escalating romantic questions
- 🎮 **Interactive "No" Button** - Gets progressively harder to click in playful ways:
  - Shrinks in size
  - Moves randomly
  - Rotates
  - Fades
  - Runs away on hover
- 💕 **"Yes" Button Growth** - Gets bigger with each "No" click
- 🎉 **Celebration Animations**:
  - Confetti explosion when "Yes" is clicked
  - Floating hearts animation
- 📱 **Fully Responsive** - Works on mobile, tablet, and desktop
- ♿ **Accessible** - ARIA labels and keyboard navigation support
- 🚀 **Static Export** - No backend required, fully deployable to Vercel

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Canvas Confetti + CSS animations
- **Deployment**: Vercel (static export)

## 📦 Installation

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or **Bun** package manager (Bun recommended for faster installation)

### Setup Steps

1. **Clone or download the repository**

```bash
cd valentineproj
```

2. **Install dependencies**

Using Bun (recommended - much faster):
```bash
bun install
```

Or using npm:
```bash
npm install
```

3. **Run development server**

```bash
npm run dev
```

Or with Bun:
```bash
bun run dev
```

4. **Open in browser**

Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Build for Production

Build the static export:

```bash
npm run build
```

This creates an `out/` directory with static files ready for deployment.

## 🚀 Deployment to Vercel

### Option 1: Deploy via Vercel CLI

1. **Install Vercel CLI**

```bash
npm install -g vercel
```

2. **Deploy**

```bash
vercel
```

Follow the prompts to deploy your app.

### Option 2: Deploy via GitHub

1. **Push code to GitHub repository**

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Connect to Vercel**

- Go to [vercel.com](https://vercel.com)
- Click "New Project"
- Import your GitHub repository
- Vercel will auto-detect Next.js settings
- Click "Deploy"

Your app will be live at `https://your-project-name.vercel.app`

### Option 3: Manual Deploy

1. **Build the project**

```bash
npm run build
```

2. **Deploy the `out/` folder**

You can deploy the `out/` folder to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

## 🎨 Customization

### Change Questions

Edit the `QUESTIONS` array in [components/ValentineCard.tsx](components/ValentineCard.tsx):

```typescript
const QUESTIONS = [
  "Will you be my Valentine? 💖",
  "Your custom question here? 🥺",
  // Add more questions...
]
```

### Customize Colors

Edit [tailwind.config.js](tailwind.config.js):

```javascript
colors: {
  'valentine-pink': '#FFB6C1',      // Light pink
  'valentine-light': '#FFF0F5',     // Very light pink
  'valentine-dark': '#FF69B4',      // Hot pink
}
```

### Adjust No Button Difficulty

Modify the `applyNoButtonDifficulty` function in [components/ValentineCard.tsx](components/ValentineCard.tsx) to change how the "No" button behaves after each click.

### Change Panda Design

Edit [components/PandaAvatar.tsx](components/PandaAvatar.tsx) to modify the SVG panda design, colors, or animations.

## 📁 Project Structure

```
valentineproj/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   ├── PandaAvatar.tsx     # Panda SVG component
│   └── ValentineCard.tsx   # Main interactive card
├── public/                 # Static assets (if needed)
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## 🎯 How It Works

1. **Initial State**: User sees panda and first question with Yes/No buttons
2. **Clicking "No"**:
   - Advances to next question
   - Makes "No" button harder to click (shrinks, moves, rotates)
   - Makes "Yes" button bigger
   - Adds playful messages
3. **Clicking "Yes"**:
   - Triggers confetti celebration
   - Shows floating hearts animation
   - Displays success message
4. **Progressive Difficulty**:
   - Click 1: Button shrinks slightly
   - Click 2: Button shrinks more and moves
   - Click 3+: Button runs away on hover
   - Click 5+: Button becomes tiny and faded

## 🐛 Troubleshooting

### Build fails

Make sure all dependencies are installed:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Confetti not showing

The `canvas-confetti` library requires a browser environment. Make sure you're using `'use client'` directive in components.

### Animations not smooth

Check that your browser supports CSS animations and that hardware acceleration is enabled.

## 📝 License

This project is open source and available for personal and commercial use.

## 💝 Credits

Created with love for Valentine's Day 2026! Feel free to customize and share with your special someone.

---

**Enjoy spreading the love! 💖🐼**
