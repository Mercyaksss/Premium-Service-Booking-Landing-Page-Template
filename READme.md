# LuxeGlow Beauty Studio — Website Template

A premium, conversion-focused booking website for makeup artists and beauty professionals. Built with pure HTML, CSS, and vanilla JavaScript — no frameworks, no plugins, no coding experience needed.

---

## Files in This Template

```
luxeglow/
├── index.html    — Every section and all the text content
├── style.css     — All colours, fonts, spacing, and layout
├── scripts.js    — Slider, animations, floating button
├── images/       — Put all your photos in this folder
└── README.md     — This file
```

> **Important:** When you deploy the site, make sure you upload the `images/` folder alongside the three main files. Without it, your photos won't show.

---

## The First 5 Things to Change

Before anything else, do these five things and the template will feel like yours:

1. **Studio name** — Search for `LuxeGlow` in `index.html` and replace every instance with your studio name
2. **WhatsApp number** — Search for `2348000000000` in `index.html` and replace every instance with your number (no `+`, no spaces)
3. **Hero images** — Open `style.css`, search for `HERO IMAGES`, and swap the three image paths
4. **Service photos** — In `index.html`, replace the `src` path in each service card with your own photos
5. **Prices** — In `index.html`, find each `<p class="service-price">` and update the amount

---

## How to Change Colors

Open `style.css`. At the very top, inside `:root { }`, you'll find the color variables:

```css
:root {
  --bg-dark:    #0F0F0F;   /* Main background — very dark */
  --primary:    #E8CFC3;   /* Soft nude — italic headings */
  --accent:     #D4A373;   /* Warm gold — buttons and highlights */
  --text-light: #FFFFFF;   /* White text */
  --text-muted: #BFBFBF;   /* Muted grey — body paragraphs */
}
```

Change any of these hex values and every button, border, and highlight on the page updates automatically.

**Quick colour ideas:**
- Rose gold accent: `#C9936A`
- Champagne accent: `#E8C99A`
- Deeper burgundy primary: `#C4A0A0`

---

## How to Replace Images

### Hero Section (3 background columns)

Open `style.css` and search for `HERO IMAGES`. You'll find three rules:

```css
#heroCol1 { background-image: url('images/look1.jpg'); }
#heroCol2 { background-image: url('images/look2.jpg'); }
#heroCol3 { background-image: url('images/look3.jpg'); }
```

Replace the file names with your own image paths. All images should be inside the `images/` folder.

**Recommended size:** at least 800 × 1200px, portrait orientation.

### All Other Images (about, services, gallery, testimonials)

In `index.html`, every image has a comment above it telling you what it's for. Just replace the `src="images/yourfile.jpg"` path with your own file name.

**Image size guide:**

| Section | Recommended size | Max file size |
|---|---|---|
| Hero columns | 800 × 1200px | 200KB |
| About photo | 600 × 750px | 200KB |
| Service cards | 600 × 750px | 150KB |
| Gallery items | 600 × 600px | 150KB |
| Testimonial look photos | 760 × 720px | 200KB |

> **Keep file sizes under 200KB.** Large images (over 1MB) will cause photos to load slowly and visibly pop into the page. Use [Squoosh.app](https://squoosh.app) or [TinyPNG.com](https://tinypng.com) to compress before uploading.

> **Do not change** `loading="eager"` to `loading="lazy"` on service card or gallery images. Eager loading is intentional — it prevents a layout glitch where images crack into view while scrolling.

---

## How to Edit Text

Every section in `index.html` has a comment block at the top explaining what to change. Just open the file and read the comments — they're written in plain English.

**Quick reference:**

| What to change | Where to find it in index.html |
|---|---|
| Studio name | Search: `LuxeGlow` |
| Browser tab title | `<title>` tag at the top |
| Hero heading | `<h1 class="hero-title">` |
| Hero subheading | `<p class="hero-subtitle">` |
| Trust cluster (rating, response time) | `<div class="hero-trust-cluster">` |
| Hero urgency line | `<p class="hero-urgency">` |
| About paragraphs | `<p class="about-text">` |
| Stats (100+, 50+, 5★) | Inside `<div class="about-stats">` |
| Artist signature | `<p class="about-signature">` |
| Why Choose Us cards | Inside `<section class="why-luxe">` |
| Service titles and prices | Inside each `<div class="service-card">` |
| Services urgency line | `<p class="section-urgency">` |
| Client reviews | Inside each `<div class="testimonial-card">` |
| Booking CTA heading and text | Inside `<section class="booking-cta">` |
| Booking urgency line | `<p class="booking-urgency">` |
| Footer contact details | Inside `<div class="footer-contact">` |
| Copyright line | `<div class="footer-bottom">` |

---

## How to Update Contact Links

### WhatsApp (used in multiple places)

Find every instance of `https://wa.me/2348000000000` and replace with your number.

Format: `https://wa.me/[country code][number]` — no `+`, no spaces, no dashes.

```
Nigeria example:  https://wa.me/2348012345678
UK example:       https://wa.me/447911123456
US example:       https://wa.me/12025550123
```

To include a pre-filled message (optional):
```
https://wa.me/2348012345678?text=Hi!%20I'd%20like%20to%20book%20a%20session.
```

### Phone number

Find `href="tel:+2348000000000"` and replace with your number including the `+` and country code.

### Email

Find `href="mailto:hello@luxeglow.com"` and replace with your email address.

### Social media links

In the footer, find the three social icon links and replace the `href="#"` with your actual profile URLs:

```html
<a href="https://instagram.com/yourstudioname" aria-label="Instagram">
<a href="https://tiktok.com/@yourstudioname" aria-label="TikTok">
<a href="https://facebook.com/yourstudioname" aria-label="Facebook">
```

---

## How to Update the Urgency Lines

There are three urgency lines across the page that create a sense of limited availability. Update them to reflect your real schedule:

| Location | What to edit |
|---|---|
| Hero section | `<p class="hero-urgency">` — slot count near the top |
| Services section | `<p class="section-urgency">` — above the service cards |
| Booking CTA section | `<p class="booking-urgency">` — below the booking buttons |

Example copy you can use:
- `Only 3 bridal slots left in January`
- `Next available date: 14 February`
- `Fully booked in December — enquire for January`

---

## How to Edit the Why Choose Us Section

The four cards in this section each have a title, description, and an SVG icon. To edit a card, find it inside `<section class="why-luxe">` in `index.html` and update the `<h3>` and `<p>` text.

**To add a card:** Copy one full `<div class="why-card">` block and paste it after the last card.

**To remove a card:** Delete one full `<div class="why-card">` block.

The grid automatically adjusts to 2 columns on tablet and 1 column on mobile regardless of how many cards you have.

---

## How to Add or Remove Testimonials

Each review is a `<div class="testimonial-card">` block inside `#testimonialTrack` in `index.html`.

**To add a review:**
1. Copy one full `<div class="testimonial-card">` block
2. Paste it before the closing `</div>` of `#testimonialTrack`
3. Update the look photo, review text, avatar photo, name, and label

The slider automatically detects the new card — no changes to `scripts.js` needed.

**To remove a review:** Delete one full `<div class="testimonial-card">` block.

### To change the slider auto-advance speed

Open `scripts.js` and find this near the top of section 4:

```js
const AUTO_SLIDE_INTERVAL = 6000; // 6 seconds
```

Change `6000` to your preferred time in milliseconds. `3000` = 3 seconds, `8000` = 8 seconds.

To turn off auto-advance entirely:

```js
const AUTO_SLIDE = false;
```

---

## How to Add or Remove Services

Each service is a `<div class="service-card">` block inside `.services-grid` in `index.html`.

**To add a service:** Copy one full service card block and paste it after the last card. The grid fits 4 cards on desktop, 2 on tablet, and 1 on mobile.

**To remove a service:** Delete one full service card block.

---

## The Floating Book Button

A green WhatsApp button stays fixed in the bottom-right corner as the user scrolls. It is hidden while the hero section is visible and appears once the user scrolls past it.

To change the link, find `id="floatBook"` near the top of `index.html` and update the `href`.

To remove it entirely, delete the element with `id="floatBook"` from `index.html`.

---

## Is It Mobile-Friendly?

Yes. The layout responds automatically at three breakpoints:

| Screen size | Layout |
|---|---|
| Desktop (1024px+) | 4-column services, 3-column gallery, side-by-side about |
| Tablet (768–1024px) | 2-column services, testimonial photo narrower |
| Mobile (under 768px) | Single column, stacked sections, hamburger menu |
| Small mobile (under 480px) | Single-column gallery, stacked booking buttons |

The testimonial slider supports touch swipe on mobile. The floating book button shrinks to an icon-only circle on small screens.

---

## Who Is This Template For?

- Makeup artists and beauty studios
- Nail technicians and lash artists
- Hair stylists and bridal beauty teams
- Photographers and creative service providers
- Any service-based business that books clients via WhatsApp or phone

No coding knowledge is required. All customisation is done by editing text and swapping image file names.

---

## How to Go Live

**Free hosting options (no technical setup needed):**

1. [Netlify Drop](https://app.netlify.com/drop) — Drag and drop your entire project folder. Live in under a minute.
2. [Vercel](https://vercel.com) — Drag and drop or connect a GitHub repo. Automatic HTTPS included.
3. [GitHub Pages](https://pages.github.com) — Free, reliable, good for storing your files with version history.

**When uploading, make sure your folder contains:**
```
index.html
style.css
scripts.js
images/   ← all your photos must be inside this folder
```

**Custom domain:** After deploying on any of the above platforms, you can connect your own domain (e.g. `www.yourstudio.com`) through the platform's dashboard settings.

---

## Quick Checklist Before Going Live

- [ ] Replaced all instances of `LuxeGlow` with your studio name
- [ ] Updated every WhatsApp link with your real number
- [ ] Updated the phone number and email address
- [ ] Replaced the hero images in `style.css`
- [ ] Replaced all service, gallery, and testimonial photos
- [ ] All images are under 200KB (compressed)
- [ ] Updated service names, descriptions, and prices
- [ ] Updated the urgency lines with real availability
- [ ] Added your real client reviews
- [ ] Replaced `#` in footer social links with your profile URLs
- [ ] Updated the footer address and copyright name
- [ ] Tested on mobile by resizing the browser or using a real phone