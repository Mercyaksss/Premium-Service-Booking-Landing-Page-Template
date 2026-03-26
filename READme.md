# 💄 LuxeGlow Beauty Studio — Website Template

A premium, modern, fully responsive booking website for makeup artists and beauty professionals. Built with pure HTML, CSS, and vanilla JavaScript — no frameworks needed.

---

## 📁 Files in This Template

```
luxeglow/
├── index.html   — All page sections and content
├── style.css    — All styles, colors, and layout
├── script.js    — Hero rotation, slider, animations
└── README.md    — This file
```

---

## 🎨 How to Change Colors

Open `style.css` and edit the variables at the very top inside `:root { }`:

```css
:root {
  --bg-dark:    #0F0F0F;   /* Main dark background */
  --primary:    #E8CFC3;   /* Soft nude (used in headings) */
  --accent:     #D4A373;   /* Warm gold (buttons, highlights) */
  --text-light: #FFFFFF;   /* White text */
  --text-muted: #BFBFBF;   /* Grey body text */
}
```

**Tips:**
- To make the accent more rose-gold, try `#C9936A`
- To make it more champagne, try `#E8C99A`
- All buttons, borders, and highlights update automatically from these variables

---

## 🖼️ How to Replace Images

### Hero Background Images
Open `script.js` and find the `heroImages` array near the top:

```js
const heroImages = [
  [
    'https://your-image-url-1.jpg',  // Left column
    'https://your-image-url-2.jpg',  // Center column
    'https://your-image-url-3.jpg',  // Right column
  ],
  // Add more sets below...
];
```

**How to add your own images:**
1. Upload your photos to a hosting service (e.g. [Cloudinary](https://cloudinary.com), [ImgBB](https://imgbb.com), or your own server)
2. Copy the direct image URL (must end in `.jpg`, `.png`, or `.webp`)
3. Replace the placeholder URLs in the array
4. Recommended size: **1200 × 800px or larger**

### About / Services / Gallery Images
In `index.html`, look for comments like:
```html
<!-- 🖼️ Replace this image with your own photo -->
<img src="https://images.unsplash.com/..." alt="..." />
```

Simply replace the `src="..."` URL with your own image URL.

---

## ✏️ How to Edit Text

All text is in `index.html`. Search for `✏️ EDIT:` comments to find every editable section.

### Common things to change:

| What | Where to look in index.html |
|---|---|
| Brand name | Search for `LuxeGlow` — change all instances |
| Hero heading | `<h1 class="hero-title">` |
| Hero subheading | `<p class="hero-subtitle">` |
| About paragraph | `<p class="about-text">` |
| Service names & prices | Inside each `<div class="service-card">` |
| Client testimonials | Inside each `<div class="testimonial-card">` |
| Footer copyright | `<div class="footer-bottom">` |
| Artist name / signature | `<p class="about-signature">` |

---

## 📞 How to Update Contact Links

### WhatsApp Button
Find all instances of `https://wa.me/2348000000000` and replace with your number:
```
https://wa.me/[COUNTRY CODE][PHONE NUMBER]
```
Example for Lagos, Nigeria (+234):
```
https://wa.me/2348012345678
```
You can also add a pre-filled message:
```
https://wa.me/2348012345678?text=Hi!%20I'd%20like%20to%20book%20a%20session.
```

### Phone Number
Find `href="tel:+2348000000000"` and replace with your number.

### Email
Find `href="mailto:hello@luxeglow.com"` and replace with your email.

### Social Media
In the footer, find the social links:
```html
<a href="#" aria-label="Instagram" target="_blank">
```
Replace `#` with your actual social media profile URLs.

---

## ⏱️ How to Change Image Rotation Speed (Hero)

In `script.js`, find:
```js
const rotationInterval = 5000;
```
Change `5000` to any number (in milliseconds). E.g.:
- `3000` = 3 seconds (faster)
- `8000` = 8 seconds (slower)

---

## 💬 How to Change Testimonial Slider Speed

In `script.js`, find:
```js
const autoSlideInterval = 5000;
```
Change similarly to above. To **disable** auto-sliding:
```js
const autoSlide = false;
```

---

## 📱 Is It Mobile-Friendly?

Yes! The layout is fully responsive:
- **Desktop:** 3–4 column grids, wide hero
- **Tablet:** 2-column grid, stacked sections
- **Mobile:** Single column, hamburger menu, touch-swipe on testimonials

---

## 🧑‍💼 Who Is This Template For?

- 💄 **Makeup artists** and beauty professionals
- 💅 **Nail technicians** and beauty service providers
- 📸 **Photographers** and creatives with a booking flow
- 🌸 Any **service-based business** wanting a luxury aesthetic

You don't need to know how to code. Most changes are just editing text and swapping image URLs.

---

## 🚀 How to Go Live

**Easiest (free) options:**
1. [**Netlify Drop**](https://app.netlify.com/drop) — Drag and drop your folder. Done.
2. [**GitHub Pages**](https://pages.github.com) — Free hosting linked to a GitHub repo
3. [**Vercel**](https://vercel.com) — Free and fast, drag and drop or GitHub import

**Custom domain:** After deploying, connect your own domain (e.g. `www.luxeglow.com`) through your host's dashboard.

---

## 🛠️ Need Help?

Look for `✏️ EDIT:` and `🖼️` comments in the code — they mark every place you might want to change something.

---

*Template crafted for beauty professionals. Customise freely for your brand.*"# Premium-Service-Booking-Landing-Page-Template" 
