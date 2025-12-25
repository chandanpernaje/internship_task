# Quick Setup Guide

## Step-by-Step Instructions

### Step 1: Install Node.js
Make sure you have Node.js installed (version 16 or higher).
Download from: https://nodejs.org/

### Step 2: Install Dependencies
Open terminal/command prompt in the project folder and run:
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

### Step 4: Open in Browser
The app will automatically open at: `http://localhost:5173`

## Project Structure Created

```
📁 html/
├── 📁 public/              # Static files (favicon, images, etc.)
├── 📁 src/
│   ├── 📁 components/
│   │   └── Login.jsx      # Login component with popup
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # React entry point
│   └── index.css          # Tailwind CSS styles
├── index.html             # HTML template
├── package.json           # Dependencies
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
├── .gitignore            # Git ignore file
├── README.md             # Full documentation
└── SETUP.md              # This file
```

## Test Login Credentials

- **Email:** `you@example.com`
- **Password:** `admin@123`

## Troubleshooting

### If npm install fails:
- Make sure Node.js is installed
- Try: `npm cache clean --force`
- Then: `npm install` again

### If dev server doesn't start:
- Check if port 5173 is available
- Try: `npm run dev -- --port 3000`

## Build for Production

```bash
npm run build
```

Output will be in the `dist` folder.


