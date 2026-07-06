# Cleveland Wholesale Cash & Carry — Website

Premium Next.js website for Cleveland Wholesale Cash & Carry.

**Tech:** Next.js 14 (App Router) · TypeScript · Tailwind CSS

---

## Before You Launch — Replace Placeholders

Search for these strings and replace them:

| Placeholder | Replace With |
|---|---|
| `[INSERT PHONE]` | Business phone number |
| `[INSERT EMAIL]` | Business email address |
| `[INSERT ADDRESS]` | Full warehouse address |
| `[INSERT HOURS]` | Business hours (e.g. Mon–Fri 8am–5pm) |
| `[INSERT MOBILE ORDERING LOGIN URL HERE]` | URL to your mobile ordering platform |

---

## 1. Run Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 2. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"

# Create a new repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/cleveland-wholesale.git
git branch -M main
git push -u origin main
```

---

## 3. Deploy to Vercel

**Option A — Vercel Dashboard (easiest):**
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **Add New Project**
3. Import your `cleveland-wholesale` GitHub repo
4. Leave all settings as defaults — Vercel auto-detects Next.js
5. Click **Deploy**

**Option B — Vercel CLI:**
```bash
npm install -g vercel
vercel
# Follow the prompts
```

---

## 4. Connect GoDaddy Domain (clevelandwholesale.com)

After deploying to Vercel:

### Step 1 — Add domain in Vercel
1. Go to your Vercel project → **Settings** → **Domains**
2. Add both:
   - `clevelandwholesale.com`
   - `www.clevelandwholesale.com`
3. Vercel will show you DNS records to configure

### Step 2 — Update GoDaddy DNS
Log into GoDaddy → **Manage DNS** for clevelandwholesale.com

**For the apex domain (clevelandwholesale.com):**

Remove the existing `A` record pointing to GoDaddy's servers, then add:

| Type | Name | Value | TTL |
|---|---|---|---|
| `A` | `@` | `76.76.21.21` | 600 |

**For www subdomain:**

| Type | Name | Value | TTL |
|---|---|---|---|
| `CNAME` | `www` | `cname.vercel-dns.com` | 600 |

> DNS changes can take 15 minutes to 48 hours to propagate globally.

### Step 3 — Verify in Vercel
Once DNS propagates, Vercel automatically provisions an SSL certificate. Both `clevelandwholesale.com` and `www.clevelandwholesale.com` will redirect to HTTPS.

---

## 5. Preserve Existing Email / MX Records

**Critical:** Do NOT touch your MX records when updating DNS. Only modify the `A` and `CNAME` records listed above.

To verify your MX records are intact after changes:
```bash
nslookup -type=MX clevelandwholesale.com
```

Your existing email provider's MX records should still appear. If email breaks after the DNS change, re-add the original MX records from GoDaddy's DNS backup.

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout (nav + footer + SEO)
│   ├── globals.css             # Global styles
│   ├── page.tsx                # Home page
│   ├── about/page.tsx
│   ├── products/page.tsx
│   ├── weekly-specials/page.tsx
│   ├── delivery-area/page.tsx
│   ├── become-a-customer/page.tsx
│   ├── customer-login/page.tsx
│   └── contact/page.tsx
└── components/
    ├── Header.tsx              # Navigation + Customer Login button
    └── Footer.tsx
```

---

## Adding Images Later

Replace placeholder sections by adding images to `/public/images/` and referencing them with Next.js `<Image>`:

```tsx
import Image from "next/image";

<Image
  src="/images/warehouse.jpg"
  alt="Cleveland Wholesale warehouse"
  width={800}
  height={500}
  className="rounded-sm"
/>
```

---

## Color Reference

| Color | Hex | Usage |
|---|---|---|
| Navy 950 | `#050D1A` | Dark backgrounds |
| Navy 900 | `#0A1628` | Header, hero |
| Red | `#DC2626` | CTAs, accents |
| White | `#FFFFFF` | Text, cards |
| Gray 50 | `#F9FAFB` | Section backgrounds |
