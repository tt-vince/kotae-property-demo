# Design System Document: The Editorial Concierge

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Editorial Concierge."** 

We are moving away from the "grid of boxes" typical of real estate platforms. Instead, we treat property discovery as a high-end lifestyle magazine experience. By utilizing intentional asymmetry, overlapping high-quality imagery, and an expansive use of whitespace, we create a sense of breathability and premium service. This system rejects the "utility-only" look in favor of a curated, soulful journey where the interface recedes to let the photography and typography guide the user home.

---

### 2. Colors: Tonal Depth & The "No-Line" Rule
Our palette is anchored in Trustworthy Blues (`primary`), balanced by the serenity of Teals (`secondary`) and the sun-drenched warmth of Soft Oranges (`tertiary`).

- **The "No-Line" Rule:** To achieve a premium feel, **1px solid borders for sectioning are strictly prohibited.** Boundaries must be defined solely through background color shifts. For example, a `surface-container-low` section should sit directly against a `surface` background to define its edge.
- **Surface Hierarchy & Nesting:** Treat the UI as physical layers. Use `surface-container-lowest` (#ffffff) for the most elevated elements (like active property cards) sitting on a `surface-container-low` (#f2f3fb) section. This "paper-on-stone" nesting creates natural depth without visual clutter.
- **The "Glass & Gradient" Rule:** Floating navigation or sticky search bars must use Glassmorphism. Apply `surface-container-lowest` at 80% opacity with a `20px` backdrop-blur. 
- **Signature Textures:** For primary CTAs and Hero backgrounds, use a subtle linear gradient from `primary` (#00478d) to `primary_container` (#005eb8) at a 135-degree angle. This adds a "lithographic" quality that flat hex codes cannot replicate.

---

### 3. Typography: The Authority of Sans
We utilize a pairing of **Plus Jakarta Sans** for expressive displays and **Inter** for functional clarity.

- **Display & Headline (Plus Jakarta Sans):** These are our "Editorial Voices." Use `display-lg` (3.5rem) with tighter letter-spacing (-0.02em) for hero headlines to convey high-end authority. 
- **Body & Labels (Inter):** Inter handles the "Utility." `body-lg` (1rem) is the standard for property descriptions, ensuring maximum legibility. 
- **Hierarchy Tonalities:** Always use `on_surface_variant` (#424752) for secondary metadata (like square footage or "Listed 2 days ago") to create a clear visual contrast against the `on_surface` (#191c21) titles.

---

### 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are often too "digital." We use **Ambient Softness** to create a welcoming, tactile environment.

- **The Layering Principle:** Depth is achieved by "stacking." 
    - Level 0: `surface` (The Base)
    - Level 1: `surface-container-low` (Content Grouping)
    - Level 2: `surface-container-lowest` (Active Interaction Cards)
- **Ambient Shadows:** For floating elements, use a multi-layered shadow: `0px 4px 20px rgba(25, 28, 33, 0.04)` and `0px 12px 40px rgba(25, 28, 33, 0.08)`. The shadow color must be a tint of `on_surface`, never pure black.
- **The "Ghost Border" Fallback:** If a container requires a border for accessibility (e.g., input fields), use `outline-variant` (#c2c6d4) at 20% opacity. Never use 100% opacity for lines.

---

### 5. Components

#### Buttons
- **Primary:** Gradient fill (`primary` to `primary_container`), `xl` (3rem) height for high-intent actions, `full` (9999px) roundedness. 
- **Secondary:** `surface-container-highest` background with `on_primary_fixed_variant` text. No border.
- **Tertiary:** Pure text using `tertiary` (#773400) with a `3px` spacing-bottom underline for an editorial "Read More" feel.

#### Elegant Property Cards
- **Structure:** Forbid divider lines. Use `spacing-6` (2rem) of vertical white space to separate the image from the title. 
- **Corners:** Use `lg` (2rem) roundedness for the main container and `md` (1.5rem) for the internal image.
- **The "Floating Tag":** Place "New Listing" chips using `secondary_container` with `on_secondary_container` text, positioned asymmetrically overlapping the top-left corner of the image.

#### Search Bars
- **Design:** Instead of a thin line, use a `surface-container-highest` pill-shaped container. 
- **Depth:** Use the Glassmorphism rule if the search bar is pinned to the top of the viewport during scroll.

#### FAQ Accordions
- **Interaction:** Avoid "boxes." Use a simple `title-md` question. On expand, the background of the entire section shifts to `surface-container-low` with a smooth `200ms` ease-in-out transition.

#### Lifestyle Image Clusters
- **Layout:** Rather than a single hero, use two overlapping images. One large `lg` rounded image and one smaller `md` rounded image offset by `spacing-8` to create the "curated" look.

---

### 6. Do's and Don'ts

**Do:**
- **Do** use `spacing-16` or `spacing-20` between major sections to create an ultra-modern, airy feel.
- **Do** use the `tertiary` (#773400) orange sparingly—only for high-conversion highlights or "Home of the Week" features.
- **Do** ensure all imagery has a consistent warm temperature to match the `tertiary_fixed` accents.

**Don't:**
- **Don't** use 1px dividers to separate list items. Use `spacing-4` padding and subtle background color shifts instead.
- **Don't** use `none` roundedness. Even "sharp" elements should have at least `sm` (0.5rem) corners to maintain the "Friendly" brand pillar.
- **Don't** use high-contrast black (#000000) for text. Always use `on_surface` (#191c21) for a softer, more premium reading experience.