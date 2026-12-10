# The Perfect Solution — Website

Mobile-first, judgment-free tax firm website. Plain HTML/CSS/JS, no build step, hosted on Netlify from GitHub.

**Tagline:** Taxes Made Simple. People Treated Right.

---

## 1. Put it on GitHub (one time, ~5 minutes)

1. Go to https://github.com/new
2. Repository name: `the-perfect-solution` · Private or Public (either works) · **do not** add a README (this one exists).
3. Click **Create repository**.
4. On your computer, in this folder:

```bash
git remote add origin https://github.com/YOUR-USERNAME/the-perfect-solution.git
git branch -M main
git push -u origin main
```

(Or open the folder in GitHub Desktop → Publish repository.)

## 2. Connect Netlify (one time, ~5 minutes)

1. Go to https://app.netlify.com → **Add new site → Import an existing project → GitHub**.
2. Pick the `the-perfect-solution` repo.
3. Build settings are read from `netlify.toml` automatically:
   - Build command: *(leave empty)*
   - Publish directory: `.`
4. Click **Deploy**. You get a live `something.netlify.app` URL in about a minute.
5. **Site configuration → Forms → Enable form detection**, then redeploy once. This turns on the contact form (Netlify Forms, 100 free submissions/month).
6. **Forms → Form notifications → Add notification → Email** → enter Kennedy's email so every "Get Started" submission lands in her inbox.
7. **Domain management → Add a domain** → enter **theperfecttaxsolution.com**. Netlify shows the DNS records to add at the registrar (or you can move the nameservers to Netlify DNS) and issues free HTTPS automatically. Turn on "Force HTTPS" and set `theperfecttaxsolution.com` as the primary domain so `www` redirects to it.

From now on: every push to `main` redeploys the site automatically.

## 3. Things Kennedy must fill in before launch

All contact details live in **one file:** `js/site-config.js`

| Field | What to put |
|---|---|
| `ownerFullName` | Kennedy's full name as it should appear on the About page |
| `phone` / `phoneHref` | Display format + `+1` digits-only version |
| `email` | Business email |
| `city` | Leave blank (fully virtual) |
| `bookingUrl` | Calendly / TaxDome / Acuity link. Leave as `contact.html` until one exists — every "Book an Appointment" button will open the form instead. |
| `portalUrl` | Secure client portal login (TaxDome, Canopy, Drake Portal…). All document uploads are directed here. Leave as `contact.html` until it exists. |
| `social.*` | Instagram / Facebook / TikTok URLs. Set to `""` to hide an icon. |

Also:
- **Photo:** `assets/images/kennedy.webp` is in place (hero + About page). Replace the file to change it.
- **Lifestyle photos:** drop `lifestyle-1.webp`, `lifestyle-2.webp`, `lifestyle-3.webp` into `assets/images/` (portrait 4:5, ~900px wide, WebP). They appear automatically on the home page; until then the panels show as gold-toned cards.
- **Social preview image:** `assets/og-image.jpg` (1200×630) is included.
- **About story:** the "Why I started" paragraphs in `about.html` describe a life-changing season without personal details. Kennedy should read and approve the wording before launch.

## 4. Editing content

Every page is a plain `.html` file. Open it, change the words, save, commit, push. Netlify redeploys automatically.

| Page | File |
|---|---|
| Home | `index.html` |
| Services | `services.html` |
| About Kennedy | `about.html` |
| FAQ | `faq.html` |
| Get Started / Contact | `contact.html` |
| Form success | `thank-you.html` |
| Privacy | `privacy.html` |

Colors and fonts: top of `css/styles.css` (`:root` block).

## 5. Images

Use WebP, compressed, max ~1600px wide for hero/section images and ~800px for portraits. Free converter: https://squoosh.app. Put files in `assets/images/`. Style guide: working moms, laptops, coffee-shop/home-office settings, soft natural light, diverse families, students, gig workers, local community. Avoid corporate stock, dollar signs, stacks of cash, refund promises.

## 6. Mobile testing

Tested at 320, 375, 390, 430, 768, 1024, 1280 and 1440px: no horizontal scroll, all tap targets ≥ 48px, form validates, phone/email/portal links resolve. Re-run after any change with any static server and a phone-width browser window.

## 7. Preview locally

Any static server works, e.g. `python3 -m http.server 8080` in this folder, then open http://localhost:8080. (The Netlify form only submits on the live Netlify site.)
