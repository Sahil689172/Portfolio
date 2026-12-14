# Deployment Guide — Sahil Poply Portfolio

## Requirements

| Requirement | Version |
|-------------|---------|
| Node.js | 20.x (LTS) |
| npm | 10.x (bundled with Node 20) |

> Verify your version: `node --version`  
> Download Node.js 20: https://nodejs.org/en/download

---

## Local Development

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

The site will be available at `http://localhost:8080`.

> The dev server uses Vite HMR (hot module replacement). Changes to source
> files reload automatically without a full page refresh.

---

## Production Build

### Build command

```bash
npm run build
```

### Output directory

```
dist/
```

Vite compiles and minifies all source files into `dist/`. JavaScript bundles
are split into content-hashed chunks under `dist/assets/`:

| Chunk | Contents |
|-------|----------|
| `vendor-react-[hash].js` | React, React DOM, React Router |
| `vendor-framer-[hash].js` | Framer Motion |
| `vendor-gsap-[hash].js` | GSAP + ScrollTrigger |
| `vendor-lenis-[hash].js` | Lenis smooth scroll |
| `index-[hash].js` | Application code |

The content hash in each filename changes only when the file's content
changes, so browsers can cache assets indefinitely without serving stale code.

### Preview the production build locally

```bash
npm run preview
```

Serves the `dist/` folder at `http://localhost:4173`.

---

## Netlify Deployment

### Build settings (already configured in `netlify.toml`)

| Setting | Value |
|---------|-------|
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node version | `20` |

### Deploy via GitHub integration (recommended)

1. Push this repository to GitHub (if not already there).
2. Log in to [app.netlify.com](https://app.netlify.com).
3. Click **Add new site → Import an existing project**.
4. Choose **GitHub** and select your repository.
5. Netlify will read `netlify.toml` and pre-fill the build settings.
6. Click **Deploy site**.

Every subsequent push to the main branch triggers an automatic redeploy.

### Deploy via Netlify CLI (manual)

```bash
# Install the CLI once
npm install -g netlify-cli

# Authenticate
netlify login

# Deploy a preview
netlify deploy --dir=dist

# Deploy to production
netlify deploy --dir=dist --prod
```

---

## Environment Variables

This portfolio has **no required environment variables** for the current
implementation. The contact section uses direct `mailto:` and social links —
there is no form submission backend or API key.

If you later add a contact form via Web3Forms or a similar service, you will
need to add the access key as a Netlify environment variable:

| Variable | Description |
|----------|-------------|
| `VITE_WEB3FORMS_KEY` | Your Web3Forms public access key |

To add it in Netlify:
1. Go to **Site configuration → Environment variables**.
2. Click **Add a variable**.
3. Set the key name and paste your access key as the value.
4. Redeploy the site for the variable to take effect.

> **Important:** `VITE_` prefixed variables are embedded into the client-side
> bundle at build time and are visible in the browser. Web3Forms access keys
> are designed for public frontend use and are safe to expose this way. Never
> put a secret key (private API key, database credential, etc.) in a
> `VITE_` variable.

---

## Custom Domain

### Connecting a domain you purchase

1. Purchase a domain from any registrar (Namecheap, Cloudflare Registrar,
   Google Domains, etc.).
2. In Netlify: go to **Domain management → Add a domain**.
3. Enter your domain (e.g. `sahilpoply.com`) and follow the wizard.
4. Netlify will give you either:
   - **Nameserver records** — point your domain's nameservers to Netlify's
     (recommended; Netlify then manages all DNS).
   - **A / CNAME records** — add these at your registrar if you want to keep
     DNS there.
5. DNS propagation typically takes a few minutes to 48 hours.

### Enabling HTTPS after connecting the domain

Netlify provisions a free TLS certificate via Let's Encrypt automatically once
DNS is verified. No manual action is required. You can confirm the certificate
status under **Domain management → HTTPS**.

### After the domain is live — update these files

Once your domain is confirmed, update the placeholder values in two files:

**`index.html`** — uncomment and fill in:
```html
<link rel="canonical" href="https://YOUR-DOMAIN.com/" />
<meta property="og:url" content="https://YOUR-DOMAIN.com/" />
```

**`public/sitemap.xml`** — replace `YOUR-DOMAIN.com`:
```xml
<loc>https://YOUR-DOMAIN.com/</loc>
```

**`public/robots.txt`** — uncomment and update:
```
Sitemap: https://YOUR-DOMAIN.com/sitemap.xml
```

---

## Image Optimisation (optional, recommended before launch)

Project screenshots in `/public` are currently served as PNG. Converting them
to WebP reduces transfer size by roughly 60–80% with no visible quality loss.

A conversion script is included:

```bash
# Install sharp (one-time)
npm install -D sharp

# Run the conversion
node scripts/convert-images.mjs
```

After running, update the `image` paths in `src/pages/SelectedWorks.tsx` from
`.png` to `.webp` for each project, then rebuild.

---

## Project Structure (reference)

```
Portfolio/
├── public/               # Static assets served as-is (images, favicon, pdf)
├── src/
│   ├── components/       # Reusable UI components (Navigation, GlyphMorph, etc.)
│   ├── hooks/            # Custom React hooks (use-scramble)
│   ├── lib/              # Shared utilities (breakpoints, reduced-motion)
│   └── pages/            # Page sections (Index, About, Experience, etc.)
├── scripts/              # Utility scripts (image conversion)
├── index.html            # HTML entry point — SEO metadata lives here
├── netlify.toml          # Netlify build, redirect and header config
├── vite.config.ts        # Vite build configuration
└── tailwind.config.ts    # Tailwind CSS configuration
```

---

## Checklist Before Going Live

- [ ] Run `npm run build` locally and confirm it completes without errors
- [ ] Run `npm run preview` and check the site visually at `localhost:4173`
- [ ] Verify all animations work (GSAP, Framer Motion, Lenis, GlyphMorph)
- [ ] Verify the contact email `sahilpoply28@gmail.com` is correct
- [ ] Verify the resume Google Drive link is publicly accessible
- [ ] Verify GitHub and LinkedIn profile URLs are correct
- [ ] Push to GitHub and confirm Netlify deploys successfully
- [ ] Connect your custom domain
- [ ] Confirm HTTPS certificate is issued
- [ ] Update canonical URL, `og:url`, sitemap and robots.txt with the final domain
- [ ] (Optional) Run the WebP conversion script and redeploy
