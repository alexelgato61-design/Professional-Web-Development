# GitHub Push Instructions

## 🔐 Authentication Issue

You're getting a **403 Permission Denied** error because your local Git is authenticated as `AlexElGato99` but the repository belongs to `alexelgato61-design`.

## ✅ Solution: Use Personal Access Token (Easiest Method)

### Step 1: Generate Personal Access Token

1. Go to: https://github.com/settings/tokens
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Give it a name: `Professional Web Development Push`
4. Set expiration: **90 days** or **No expiration**
5. Select scopes:
   - ✅ **repo** (Full control of private repositories)
6. Click **"Generate token"**
7. **COPY THE TOKEN** (you won't see it again!)

### Step 2: Push with Token

Open PowerShell in your project folder and run:

```powershell
git push https://YOUR_TOKEN_HERE@github.com/alexelgato61-design/Professional-Web-Development.git main:main
```

Replace `YOUR_TOKEN_HERE` with the token you copied.

### Step 3: Save Token for Future Pushes (Optional)

To avoid typing the token every time:

```powershell
git remote set-url origin https://YOUR_TOKEN_HERE@github.com/alexelgato61-design/Professional-Web-Development.git
```

Then you can simply use:
```powershell
git push origin main:main
```

---

## 🎯 Alternative Method: GitHub Desktop

1. Download **GitHub Desktop**: https://desktop.github.com/
2. Sign in with **alexelgato61-design** account
3. Open the repository: `File` → `Add Local Repository`
4. Browse to: `D:\download\Company-Services-Website-two-Languages\Developement-Company-Website-using-Nextjs`
5. Click **"Push origin"** button

---

## 📊 Your Current Status

✅ **Commits Ready:**
- Latest commit: `Migrate contact form from Nodemailer to EmailJS`
- All changes are committed locally
- 2 commits ahead of remote

✅ **Changes Included:**
- EmailJS integration in Contact.tsx
- Removed old API route
- Updated .env.local.example
- Added setup and troubleshooting guides
- package.json with @emailjs/browser

📌 **Your repository:** https://github.com/alexelgato61-design/Professional-Web-Development

---

## 🚀 Quick Command (After Getting Token)

```powershell
# Replace YOUR_TOKEN with your actual token
git push https://YOUR_TOKEN@github.com/alexelgato61-design/Professional-Web-Development.git main:main
```

That's it! Your changes will be uploaded to GitHub. 🎉
