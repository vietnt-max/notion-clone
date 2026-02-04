# Deployment Guide

This guide will help you deploy your Notion Design System Clone to GitHub and Vercel.

## Prerequisites

- A GitHub account
- A Vercel account (you can sign up with GitHub)

## Step 1: Push to GitHub

### Option A: Using GitHub CLI (Fastest)

If you have GitHub CLI installed:

```bash
cd notion-clone
gh repo create notion-clone --public --source=. --remote=origin --push
```

### Option B: Manual GitHub Setup

1. **Create a new repository on GitHub:**
   - Go to https://github.com/new
   - Repository name: `notion-clone`
   - Description: "A beautiful Next.js application showcasing the Notion design system"
   - Make it **Public**
   - **Do NOT** initialize with README (we already have one)

2. **Push your code:**

```bash
cd notion-clone
git remote add origin https://github.com/YOUR_USERNAME/notion-clone.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

3. **Verify:** Your repository should now be live at:
   ```
   https://github.com/YOUR_USERNAME/notion-clone
   ```

## Step 2: Deploy to Vercel

### Option A: Using Vercel Dashboard (Recommended for first deployment)

1. **Go to Vercel:**
   - Visit https://vercel.com/new
   - Sign in with your GitHub account if you haven't already

2. **Import your repository:**
   - Click "Import Git Repository"
   - Select your GitHub account
   - Find and select `notion-clone`
   - Click "Import"

3. **Configure (Optional):**
   - Project Name: `notion-clone` (or customize)
   - Framework Preset: Next.js (should be auto-detected)
   - Root Directory: `./`
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `.next` (auto-detected)

4. **Deploy:**
   - Click "Deploy"
   - Wait 1-2 minutes for the build to complete

5. **Your site is live!**
   - You'll get a URL like: `https://notion-clone-xxx.vercel.app`
   - You can set up a custom domain in Project Settings

### Option B: Using Vercel CLI

If you have Vercel CLI installed:

```bash
cd notion-clone
vercel
```

Follow the prompts:
- Set up and deploy: `Y`
- Which scope: Select your account
- Link to existing project: `N`
- Project name: `notion-clone`
- Directory: `./`
- Override settings: `N`

For production deployment:
```bash
vercel --prod
```

## Step 3: Continuous Deployment

Once deployed, Vercel automatically sets up continuous deployment:

- **Every push to `main`** triggers a production deployment
- **Every pull request** gets a preview deployment with a unique URL
- All deployments are automatic - just push your code!

## Environment Variables (if needed later)

If you add environment variables later:

1. Go to your Vercel project dashboard
2. Click "Settings" → "Environment Variables"
3. Add your variables for Production, Preview, and Development
4. Redeploy to apply changes

## Custom Domain (Optional)

1. Go to your Vercel project dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow the DNS configuration instructions

## Troubleshooting

### Build fails
- Check the build logs in Vercel dashboard
- Make sure all dependencies are in `package.json`
- Verify the build works locally: `npm run build`

### Git push rejected
```bash
git pull origin main --rebase
git push origin main
```

### Vercel deployment fails
- Check that your GitHub repository is public or Vercel has access
- Verify `package.json` has all required scripts
- Check Vercel build logs for specific errors

## Useful Links

- **GitHub Repository:** https://github.com/YOUR_USERNAME/notion-clone
- **Vercel Dashboard:** https://vercel.com/dashboard
- **Vercel Documentation:** https://vercel.com/docs
- **Next.js Deployment Docs:** https://nextjs.org/docs/deployment

## Success!

Your Notion Design System Clone should now be:
- ✅ Hosted on GitHub
- ✅ Deployed on Vercel
- ✅ Automatically deploying on every push
- ✅ Accessible via a public URL

Share your deployed site and show off the beautiful Notion design system! 🎉
