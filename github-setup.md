# GitHub Setup Instructions

## Option 1: Using GitHub CLI (Recommended)

If you have GitHub CLI installed, run:

```bash
cd notion-clone
gh repo create notion-clone --public --source=. --remote=origin --push --description "A beautiful Next.js application showcasing the Notion design system"
```

## Option 2: Manual Setup

1. Go to [GitHub](https://github.com/new) and create a new repository named `notion-clone`
2. Make it **Public**
3. Do NOT initialize with README, .gitignore, or license (we already have these)
4. After creating the repository, run these commands:

```bash
cd notion-clone
git remote add origin https://github.com/YOUR_USERNAME/notion-clone.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Verify

After pushing, your repository should be live at:
`https://github.com/YOUR_USERNAME/notion-clone`

## Next Steps

Once the code is on GitHub, proceed to deploy on Vercel:

1. Go to [Vercel](https://vercel.com/new)
2. Import your GitHub repository
3. Click "Deploy"
4. Your site will be live in minutes!
