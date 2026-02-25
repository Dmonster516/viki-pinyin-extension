# GitHub Pages Setup for Privacy Policy

Follow these steps to host your privacy policy on GitHub Pages.

## Step 1: Log in to GitHub (one-time)

```bash
gh auth login
```

Choose: GitHub.com → HTTPS → Login with a web browser. Complete the auth flow.

## Step 2: Create the repo and push

Run this from the extension folder:

```bash
cd /Users/ktair/Documents/viki-pinyin-extension
gh repo create viki-pinyin-extension --public --source=. --push
```

If the repo name `viki-pinyin-extension` is taken, use a different name (e.g. `viki-pinyin-subtitles`) and update the URL below.

## Step 3: Enable GitHub Pages

1. Go to https://github.com/YOUR_USERNAME/viki-pinyin-extension/settings/pages
2. Under **Source**, select **Deploy from a branch**
3. Branch: **main**, Folder: **/ (root)**
4. Click **Save**

## Step 4: Get your privacy policy URL

After Pages deploys (1–2 minutes), your privacy policy URL will be:

```
https://YOUR_USERNAME.github.io/viki-pinyin-extension/privacy-policy.html
```

Replace `YOUR_USERNAME` with your GitHub username.

## Step 5: Add to Chrome Web Store

Paste this URL into the **Privacy policy** field in your extension listing.
