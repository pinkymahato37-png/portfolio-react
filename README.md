f# 🎨 Portfolio React

> A modern, minimal Vite + React portfolio showcasing Jagdish Chandra Mahato's creative development and design work.

[![Deployed on Render](https://img.shields.io/badge/Deployed%20on-Render-46E3B7?style=flat-square&logo=render)](https://render.com)
[![Built with React](https://img.shields.io/badge/Built%20with-React-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Built with Vite](https://img.shields.io/badge/Built%20with-Vite-646CFF?style=flat-square&logo=vite)](https://vitejs.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

---

## ✨ Features

- 🎯 **Hero Section** - Professional header with portrait and navigation
- 📖 **About Section** - Background and skills overview  
- 🚀 **Projects Showcase** - Display of web and 3D design work
- 📧 **Contact Section** - Get in touch information
- 📱 **Responsive Design** - Mobile-friendly layout
- 🎨 **Modern Styling** - Clean CSS with custom properties
- ⚡ **Fast Performance** - Built with Vite for instant page loads

## 🛠️ Skills & Tech Stack

**Full Stack Development:**
- MERN Stack (MongoDB, Express, React, Node.js)
- JavaScript & TypeScript

**Design & 3D:**
- 3D Design (Blender)
- Game Development (Unity)

**Languages:**
- C, Java, JavaScript

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx       - Hero section with navigation
│   ├── About.jsx        - About and skills section
│   ├── Projects.jsx     - Projects showcase
│   ├── Contact.jsx      - Contact information
│   └── Background.jsx   - Background component
├── assets/
│   └── hero-photo.jpg   - Your portrait image
├── App.jsx              - Main app component
├── main.jsx             - Entry point
└── styles.css           - Global styles
```

## 🚀 Live Demo

**[View Portfolio Live →](https://portfolio-react-pinkymahato37.onrender.com)** (Deployed on Render)

---

## 🔧 Local Development

### Prerequisites
- **Node.js:** v18+ or v20+
- **npm:** v9+

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/pinkymahato37-png/portfolio-react.git
   cd portfolio-react
   ```

2. **Install dependencies:**
   ```bash
   npm install

| Component | File Path | Purpose |
|-----------|-----------|---------|
| **Header/Hero** | `src/components/Header.jsx` | Name, nav, portrait display |
| **About Section** | `src/components/About.jsx` | Background & skills |
| **Projects** | `src/components/Projects.jsx` | Project showcase |
| **Contact** | `src/components/Contact.jsx` | Contact information |

### Customize Styling
- Edit `src/styles.css` for all styling
- Use CSS custom properties (variables) for easy theme adjustments
- Color scheme, fonts, spacing all controlled via variables

### Environment Variables

Create `.env` file for development (optional):
```env
VITE_APP_NAME=Portfolio React
VITE_APP_VERSION=1.0.0
```

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder (~50KB gzipped) ready for deployment.

```bash
npm run preview
```

Preview the production build locally before deploying.

## 🚀 Deployment to Render

### Automatic Deployment (Recommended)

1. **Push to GitHub** (already done ✓)
   ```bash
   git push origin main
   ```
� Project Structure Explained

```
portfolio-react/
├── 📄 index.html              # Entry HTML file & Vite config
├── 📦 package.json            # Dependencies & scripts
├── 🎨 tsconfig.json           # TypeScript configuration
├── .env.production            # Production environment variables
├── render.yaml                # Render deployment config
├── DEPLOYMENT.md              # Deployment guide
├── README.md                  # This file
│
├── 📁 src/
│   ├── main.jsx               # React app entry point
│   ├── App.jsx                # Root component
│   ├── styles.css             # Global styles
│   │
│   ├── 📁 components/
│   │   ├── Header.jsx         # Hero section with nav & portrait
│   │   ├── About.jsx          # About & skills section
│   │   ├── Projects.jsx       # Projects showcase
│   │   ├── Contact.jsx        # Contact information
│   │   └── Background.jsx     # Background component
│   │
│   └── 📁 assets/
│       ├── hero-photo.jpg     # Your portrait (add this!)
│       ├── avatar.svg         # Avatar images
│       └── project*.svg       # Project thumbnails
│
└── 📁 dist/                   # Build output (created by `npm run build`)
```

## 🐛 Troubleshooting

### Build Fails on Render
- ✓ Check `package.json` has `build` script
- ✓ Ensure all dependencies are in `package.json`
- ✓ Verify `.gitignore` doesn't exclude important files
- View build logs in Render dashboard

### Site Shows 404
- ✓ Verify Publish Directory is `dist`
- ✓ Ensure `npm run build` creates `dist` folder locally
- ✓ Check build script in Render settings

### Portrait Image Not Loading
- ✓ File must be named `hero-photo.jpg`
- ✓ Place in `src/assets/` folder
- ✓ Restart dev server (`npm run dev`)

## 💡 Tips & Best Practices

- **Performance:** Vite provides instant hot module replacement (HMR) during development
- **SEO:** Update titles and meta descriptions in `index.html`
- **Social Media:** Add Open Graph meta tags for better sharing
- **Analytics:** Add Google Analytics via environment variables
- **Performance Monitoring:** Render provides built-in monitoring

## 🤝 Contributing

This is a personal portfolio project. To use it as a template:

1. Fork this repository
2. Clone to your local machine
3. Replace content with your own
4. Deploy to your preferred platform

## 📞 Support & Resources

- **[Vite Documentation](https://vitejs.dev)**
- **[React Documentation](https://react.dev)**
- **[Render Documentation](https://docs.render.com)**
- **[GitHub Help](https://docs.github.com)**

## 📝 License

This project is open source and available under the **MIT License** - feel free to use as your own portfolio template.

---

<div align="center">

**Made with ❤️ by Jagdish Chandra Mahato**

[GitHub](https://github.com/pinkymahato37-png) | [Portfolio](https://portfolio-react-pinkymahato37.onrender.com)

[![Render Badge](https://img.shields.io/badge/Deployed%20with-Render-46E3B7?style=for-the-badge&logo=render)](https://render.com)

</div>`
     - **Branch:** `main`

3. **Click "Create Static Site"** and wait for deployment (~2-3 minutes)

4. **Your site goes live!** 🎉
   - URL: `https://your-site-name.onrender.com`
   - Automatically redeploys when you push to GitHub

### Environment Variables on Render

In Render dashboard → Site Settings → Environment:
```
NODE_ENV=production
```

### Custom Domain (Optional)

1. Site Settings → Custom Domain
2. Add your custom domain
3. Follow DNS instructions

**For full deployment guide, see [DEPLOYMENT.md](DEPLOYMENT.md)**

## 🌐 Deploy to Other Platforms

Your portfolio can also be deployed to:
- **[Vercel](https://vercel.com)** - Recommended for React projects
- **[Netlify](https://netlify.com)** - Easy Git integration  
- **[GitHub Pages](https://pages.github.com)** - Free static hosting
- **[AWS Amplify](https://aws.amazon.com/amplify/)** - Enterprise-grade hosting
- Edit src/styles.css for all styling
- CSS custom properties (variables) for easy theme adjustments

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder ready for deployment.

## 🔗 Deployment

Your portfolio can be deployed to:
- **Vercel** - Recommended for React projects
- **Netlify** - Easy Git integration
- **GitHub Pages** - Free hosting
- **Traditional Hosting** - Any web server

## 📝 License

Personal portfolio project - feel free to customize and use as your own.

---

**Made with ❤️ using React + Vite**
