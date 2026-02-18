# 🚀 Deployment Guide - Render

This guide will walk you through deploying your Portfolio React app to Render.

## Prerequisites

1. **GitHub Account** - Repository hosting
2. **Render Account** - Free at https://render.com
3. **Your code pushed to GitHub**

## Step-by-Step Deployment

### 1. Push Your Project to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Portfolio React app"

# Add remote (replace YOUR_USERNAME and YOUR_REPO)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 2. Create Account on Render

- Visit https://render.com
- Sign up with GitHub (easier synchronization)
- Authorize Render to access your GitHub repositories

### 3. Create a New Static Site on Render

1. **Dashboard** → Click "New +"
2. Select **"Static Site"**
3. **Connect Repository:**
   - Choose your portfolio repository
   - Click "Connect"

4. **Configure Build Settings:**
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
   - **Branch:** `main`

5. **Environment Variables (Optional):**
   - Add any variables from `.env` file if needed
   - Example: `NODE_ENV: production`

6. **Click "Create Static Site"**

### 4. Wait for Build & Deployment

- Render will automatically:
  - Install dependencies (`npm install`)
  - Build your project (`npm run build`)
  - Deploy the `dist` folder
  - Provide you a live URL

### 5. Your Site is Live! 🎉

Your portfolio will be available at: `https://your-site-name.onrender.com`

## File Descriptions

| File | Purpose |
|------|---------|
| `.env` | Development environment variables |
| `.env.production` | Production environment variables |
| `render.yaml` | Render configuration (optional, can use dashboard instead) |
| `requirements.txt` | Reference for Node.js dependencies |

## Common Issues & Solutions

### Build Fails
- Check that `package.json` has correct `build` script
- Ensure all dependencies are listed in `package.json`
- Verify `.gitignore` doesn't exclude important files

### Site Shows 404
- Verify `publish directory` is set to `dist`
- Check that `npm run build` creates the `dist` folder
- View build logs in Render dashboard

### Environment Variables Not Loading
- Variables must start with `VITE_` to be exposed in Vite
- Redeploy after adding/changing environment variables
- Check `.env.production` for production values

## Automatic Redeployment

Render will automatically redeploy when you push to GitHub:
1. Push changes to main branch
2. Render automatically detects the change
3. New build starts automatically
4. Site updates once build completes

## Custom Domain (Optional)

1. Go to your Render site settings
2. Find "Custom Domain"
3. Add your domain and follow DNS instructions

## Performance Tips

- Build succeeds in ~2-3 minutes
- Static sites on Render are globally distributed
- Use Redis/backend services if you add backend functionality later

---

**Need help?** Check Render docs: https://docs.render.com
