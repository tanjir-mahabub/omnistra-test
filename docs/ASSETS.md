# Assets (images, icons, fonts)

## কোথায় রাখব

**সব static assets রাখুন:** `public/assets/`

Next.js এ `public/` এর ভেতরের ফাইল সরাসরি site root থেকে serve হয়। তাই:

- `public/assets/images/hero.png` → URL: **`/assets/images/hero.png`**
- `public/assets/icons/logo.svg` → URL: **`/assets/icons/logo.svg`**

প্রজেক্টে একটা সুবিন্যস্ত structure দেয়া আছে:

```
public/
  assets/
    images/    → hero, backgrounds, illustrations
    icons/     → SVG/icons
    fonts/     → optional: custom fonts
```

## কিভাবে use করব

### 1. HTML / JSX এ image

```tsx
<img src="/assets/images/hero.png" alt="Hero" />

// Next.js Image (optimization চাইলে)
import Image from "next/image";
<Image src="/assets/images/hero.png" alt="Hero" width={800} height={400} />
```

### 2. CSS / globals.css এ

```css
.hero {
  background-image: url("/assets/images/hero-bg.png");
}
```

### 3. JS/TS এ path (যেমন link বা config)

```ts
const logoUrl = "/assets/icons/logo.svg";
```

### 4. SVG component হিসেবে use (import দিয়ে)

SVG কে component হিসেবে নিতে চাইলে সেটা রাখুন `components/ui/icons/` এ এবং import করে use করুন (যেমন `ArrowIcon`, `AnnouncementArrowIcon`)।  
Static file হিসেবে রাখতে চাইলে `public/assets/icons/` এ রাখুন এবং `src="/assets/icons/xyz.svg"` use করুন।

## সংক্ষেপে

| রাখার জায়গা       | কখন use করব              |
|--------------------|---------------------------|
| `public/assets/`   | URL দিয়ে (img src, CSS, link) |
| `components/.../icons/` | React component হিসেবে import করে |

**মনে রাখুন:** `public/` এর ভেতরে path লিখতে হবে **`/` দিয়ে শুরু** (root থেকে), যেমন `/assets/images/hero.png`।
