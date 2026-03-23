# 🚀 Deploying ObsidianSDET to GitHub Pages

A complete, free deployment guide. No server needed — GitHub Pages hosts static websites for free.

---

## Prerequisites

- A GitHub account (free) → [github.com/signup](https://github.com/signup)
- Git installed on your computer → [git-scm.com](https://git-scm.com/downloads)
- The ObsidianSDET project folder on your computer

---

## Step 1 — Create a GitHub Repository

1. Go to [github.com](https://github.com) and sign in.
2. Click the **"+"** icon in the top-right corner → **"New repository"**.
3. Fill in the details:
   - **Repository name:** `obsidiansdet` (or any name you prefer)
   - **Description:** `UI Automation Practice Platform` (optional)
   - **Visibility:** ✅ **Public** ← Must be Public for free GitHub Pages
   - **Initialize:** Leave all checkboxes **unchecked** (we'll push existing code)
4. Click **"Create repository"**.

> 💡 Your site URL will be: `https://YOUR-USERNAME.github.io/obsidiansdet/`

---

## Step 2 — Initialize Git in the Project

Open your terminal (Command Prompt / Terminal / Git Bash) and navigate to the project folder:

```bash
cd path/to/obsidiansdet
```

Initialize a Git repository:

```bash
git init
git add .
git commit -m "Initial commit: ObsidianSDET platform"
```

---

## Step 3 — Connect to GitHub & Push

Copy the remote URL from the GitHub page you just created. It will look like:
`https://github.com/YOUR-USERNAME/obsidiansdet.git`

Run these commands:

```bash
git remote add origin https://github.com/YOUR-USERNAME/obsidiansdet.git
git branch -M main
git push -u origin main
```

Enter your GitHub username and password (or Personal Access Token) when prompted.

> 🔑 **Note:** GitHub no longer accepts passwords. Generate a Personal Access Token at:
> **GitHub Settings → Developer Settings → Personal Access Tokens → Generate new token (classic)**
> Grant it `repo` scope. Use this token as your password.

---

## Step 4 — Enable GitHub Pages

1. Go to your repository on GitHub.
2. Click **"Settings"** tab (top navigation).
3. In the left sidebar, click **"Pages"**.
4. Under **"Build and deployment"**:
   - **Source:** Select **"Deploy from a branch"**
   - **Branch:** Select **`main`**
   - **Folder:** Select **`/ (root)`**
5. Click **"Save"**.

GitHub will show: *"Your site is ready to be published at https://YOUR-USERNAME.github.io/obsidiansdet/"*

---

## Step 5 — Wait for Deployment

GitHub Pages typically deploys in **1–3 minutes**. You can monitor progress:

1. Go to your repository → **"Actions"** tab.
2. You'll see a workflow called "pages build and deployment".
3. Wait for the green ✅ checkmark.

---

## Step 6 — Access Your Live Site

Visit: **`https://YOUR-USERNAME.github.io/obsidiansdet/`**

You should see the ObsidianSDET login page. Register a new account and start solving problems!

---

## Step 7 — Updating the Site (Future Changes)

Whenever you make changes to the code, push them to GitHub and the site will automatically redeploy:

```bash
# Make your changes, then:
git add .
git commit -m "Add new problem / fix bug"
git push
```

Deployment takes 1–2 minutes after pushing.

---

## File Structure Overview

```
obsidiansdet/
├── index.html          ← Login & Registration page
├── problems.html       ← Problem library (20 problems)
├── problem.html        ← Code editor + validator
├── learning.html       ← Learning paths & roadmap
├── js/
│   ├── data.js         ← All 20 problems + validators
│   └── auth.js         ← Auth & session management
└── DEPLOYMENT.md       ← This guide
```

---

## Troubleshooting

### ❌ "404 Not Found" after enabling Pages
- Ensure the repository is **Public**, not Private.
- Check that `index.html` is in the **root** of the repository (not inside a subfolder).
- Wait a few more minutes for the first deployment to complete.

### ❌ "Permission denied" when pushing
- Use a **Personal Access Token** instead of your password.
- Or set up **SSH keys**: [docs.github.com/authentication/connecting-to-github-with-ssh](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)

### ❌ CSS/JS not loading (blank page or unstyled)
- All paths must be **relative** (not absolute). The project already uses relative paths.
- Check the browser console (F12) for 404 errors on assets.

### ❌ Site shows old version after update
- Hard refresh: **Ctrl+Shift+R** (Windows) / **Cmd+Shift+R** (Mac).
- GitHub Pages caches pages — wait 2–3 minutes after pushing.

---

## Custom Domain (Optional)

To use your own domain (e.g., `sdet.mywebsite.com`):

1. In **Settings → Pages**, enter your custom domain.
2. At your domain registrar, add a **CNAME record**:
   - Name: `sdet` (or your subdomain)
   - Value: `YOUR-USERNAME.github.io`
3. Check **"Enforce HTTPS"** once the DNS propagates (can take up to 24 hours).

---

## Alternative: Deploy with GitHub Desktop (No Command Line)

1. Download [GitHub Desktop](https://desktop.github.com/).
2. Click **"Add an Existing Repository from your Hard Drive"**.
3. Select the `obsidiansdet` folder.
4. Click **"Publish repository"** → set to Public.
5. Follow Step 4 above to enable Pages from the GitHub website.

---

## What Students See

Once deployed, students can:

1. **Register** with any email/password (stored in their browser's localStorage).
2. **Browse** 20 UI Automation problems across 17 domains.
3. **Write code** in Java or Python with a real code editor.
4. **Run Tests** for instant feedback on their solution patterns.
5. **Submit** to get a detailed score with points per test case.
6. **Track progress** across all problems in the Learning Hub.

---

*Built with ❤️ using plain HTML, Tailwind CSS, and vanilla JavaScript. No backend required.*
