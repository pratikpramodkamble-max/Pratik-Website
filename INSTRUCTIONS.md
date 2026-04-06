# Pratik Kamble — Personal Website

## What's in this folder

- `index.html` — the main (and only) page
- `style.css` — all styling
- `script.js` — animations and interactivity
- `INSTRUCTIONS.md` — you're reading it

## Before you deploy

1. **Add your CV**: Drop your CV as `Pratik_Kamble_CV.pdf` in this same folder (root of the repo). The "Download My CV" buttons link to this file.

2. **Update email if needed**: The contact section currently links to `kamblepratik1909@gmail.com`. If that changes, update it in `index.html`.

---

## Step 1: Upload to GitHub

1. Go to [github.com](https://github.com) and sign in (or create an account)
2. Click the **+** icon (top right) → **New repository**
3. Name it something like `pratik-website`
4. Keep it **Public** (required for free Vercel hosting)
5. Click **Create repository**
6. On the next screen, click **"uploading an existing file"**
7. Drag and drop ALL files from this folder (`index.html`, `style.css`, `script.js`, `Pratik_Kamble_CV.pdf`) into the upload area
8. Click **Commit changes**

---

## Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up with your GitHub account
2. Click **"Add New..."** → **Project**
3. Find and select your `pratik-website` repo
4. Vercel will auto-detect it as a static site — no config needed
5. Click **Deploy**
6. Your site will be live at a `*.vercel.app` URL within seconds

---

## Step 3: Connect your GoDaddy domain

1. In the Vercel dashboard, go to your project → **Settings** → **Domains**
2. Type in your custom domain (e.g. `pratikkamble.com`) and click **Add**
3. Vercel will show you DNS records to configure. Go to [GoDaddy DNS Manager](https://dcc.godaddy.com/manage-dns):
   - **Root domain** (`pratikkamble.com`): Add/edit an **A record** → value: `76.76.21.21`
   - **www subdomain**: Add a **CNAME record** → value: `cname.vercel-dns.com`
4. Save changes in GoDaddy
5. Wait a few minutes (can take up to 48 hours, usually much faster)
6. Vercel will auto-provision a free SSL certificate — your site will be live on HTTPS

---

## Making future changes

- Edit files directly on GitHub, or clone the repo locally
- Every push to the `main` branch auto-deploys on Vercel
- To add new pages later, just create new `.html` files and link them from the nav

---

That's it. If you run into any issues, the [Vercel docs](https://vercel.com/docs) and [GoDaddy DNS help](https://www.godaddy.com/help/manage-dns-records-680) are solid resources.
