# Fund The Idea — UI Design System & Frontend SRS
**Document Version:** 1.0.0  
**Specification Type:** Strict Software Requirements Specification (SRS) & UI Blueprint  
**Target Codebase:** `Fund The Idea` Web Application (`index.html` & future modular components)  
**Authority:** Single Source of Truth for all Visual, Typographic, Color, Layout, and Component Implementations  


---


## 1. Executive Summary & Design Philosophy

### 1.1 The Subtractive Art-Directed System
The design system of **Fund The Idea** is strictly governed by a **Subtractive Art-Directed Paradigm**. Unlike mainstream web templates that rely on decorative cards, heavy drop-shadows, saturated gradients, or glassmorphism, this platform utilizes:
- **Clean editorial structures:** Information is organized using thin architectural rule lines (`--border-subtle`), unboxed content divisions, and typographic pacing.
- **Surface contrast:** Distinction between sections is created by alternating the background tone between warm canvas paper (`--bg-canvas`: `#FAF9F6`) and crisp white surface (`--bg-surface`: `#FFFFFF`).
- **Tactile functionality:** Actionable elements use understated, sharp borders (`--radius-sm`: `4px`), deliberate hover shifts, and high-contrast sapphire accents.

### 1.2 Non-Negotiable Invariants (DOs and DON'Ts)

| Forbidden (Strictly Prohibited) | Required Standard (Mandatory) |
| :--- | :--- |
| ❌ **No Glassmorphism:** Never use `backdrop-filter: blur()`, semi-transparent frosted cards, or translucent borders. | ✅ **Solid Surfaces:** Use opaque surfaces (`#FFFFFF` or `#FAF9F6`) with solid structural borders (`#E5E2DA`). |
| ❌ **No Gradient Lines or Gradient Text:** No `linear-gradient` borders, glowing text fills, or rainbow accents. | ✅ **Solid Editorial Rules:** Use clean `1px solid var(--border-subtle)` or `2px solid var(--text-primary)` dividing rules. |
| ❌ **No Card-Traps:** Do not enclose every piece of data inside isolated floating rounded boxes with heavy shadows. | ✅ **Unboxed Rows & Open Grids:** Use directory listings, horizontal narrative columns, and split layouts separated by border dividers. |
| ❌ **No Floating Decorative Blobs:** No blurred ambient glowing spheres or background mesh blobs. | ✅ **Clean Flat Canvas:** Maintain an untainted editorial canvas with rhythmic whitespace. |
| ❌ **No Random Border Radii:** Never use `rounded-2xl`, `rounded-3xl` or pill-shaped buttons for standard actions. | ✅ **Fixed Geometric Radius:** Strictly use `4px` (`--radius-sm`) for interactive components and `6px` (`--radius-md`) for modals. |
| ❌ **No Off-Palette Colors:** Never inject random Bootstrap/Tailwind blues, purples, or greys. | ✅ **Exact Token Mapping:** Every UI element must resolve strictly to the CSS Custom Properties declared in `:root`. |

---

## 2. Global Design Tokens (CSS Variables)

All future pages, components, modals, and widgets MUST reference these CSS custom properties. Hardcoding arbitrary hex codes in stylesheets is strictly prohibited.

```css
:root {
  /* Surface & Canvas Backgrounds */
  --bg-canvas: #FAF9F6;       /* Alabaster / Warm Paper Off-White (Default page backdrop) */
  --bg-surface: #FFFFFF;      /* Pure Crisp White (Alternating sections, inputs, dialogs, navbar) */
  --bg-subtle: #F2EFEB;       /* Muted Greige / Stone (Hover fills, chip backgrounds, close buttons) */

  /* Structural Border Lines */
  --border-subtle: #E5E2DA;   /* Whisper Stone (Dividers, table rows, section separators, nav line) */
  --border-strong: #C8C4B7;   /* Architectural Slate (Input borders, secondary buttons, blockquote line) */

  /* Typographic Ink Colors */
  --text-primary: #14171F;    /* Deep Charcoal Ink (Headings, primary labels, active tabs) */
  --text-secondary: #4A5160;  /* Cool Graphite (Body text, subheadings, descriptions, nav links) */
  --text-muted: #757D8A;      /* Slate Muted Grey (Captions, step indices, metadata, placeholders) */

  /* Brand & Status Accents */
  --brand-primary: #0F52BA;   /* Sapphire Royal Blue (Primary CTA, links, focus rings) */
  --brand-primary-hover: #0B3F91; /* Deep Cobalt (Primary button hover, active link hover) */
  --brand-danger: #D93829;    /* Crimson Red (Validation errors, error input borders) */
  --whatsapp-green: #128C7E;  /* WhatsApp Official Teal (WhatsApp action desk, mobile floating button) */
  --whatsapp-hover: #0E6B60;  /* WhatsApp Darker Teal Hover */

  /* Typography Stack */
  --font-sans: 'Instrument Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

  /* Strict Geometric Radii */
  --radius-sm: 4px;           /* Buttons, inputs, tags, thumbnails, cards */
  --radius-md: 6px;           /* Modal dialog containers */
}
```

### 2.1 Color Palette Specifications

| Token Name | Hex Code | RGB | Role / Usage Context |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#FAF9F6` | `250, 249, 246` | Base page background, case study hover backdrop, tag badge fills |
| `--bg-surface` | `#FFFFFF` | `255, 255, 255` | Navbar background, alternating sections (About, Process, Projects), input fields, modal dialogs |
| `--bg-subtle` | `#F2EFEB` | `242, 239, 235` | Secondary button hover, partner row hover, icon button hover |
| `--border-subtle` | `#E5E2DA` | `229, 226, 218` | Section borders, directory horizontal dividers, footer boundary rule |
| `--border-strong` | `#C8C4B7` | `200, 196, 183` | Default input border, secondary button stroke, blockquote left marker |
| `--text-primary` | `#14171F` | `20, 23, 31` | All titles, H1-H4 headings, active filters, bold metrics, primary ink |
| `--text-secondary` | `#4A5160` | `74, 81, 96` | Paragraph narrative, descriptive summaries, secondary nav links |
| `--text-muted` | `#757D8A` | `117, 125, 138` | Section index tags (`01 / ABOUT`), metric subtitles, copyright, form hint text |
| `--brand-primary` | `#0F52BA` | `15, 82, 186` | Primary action buttons, interactive hyperlinks, keyboard focus rings |
| `--brand-primary-hover` | `#0B3F91` | `11, 63, 145` | Hover and active state for primary actions and sapphire elements |
| `--brand-danger` | `#D93829` | `217, 56, 41` | Form validation error borders, alert feedback text |
| `--whatsapp-green` | `#128C7E` | `18, 140, 126` | Floating WhatsApp Desk button, WhatsApp direct dialog actions |

---

## 3. Typography Hierarchy & Rules

### 3.1 Font Family & Webfont Loading
The official typeface is **Instrument Sans**. Fallback font stacks are strictly defined to preserve typographic metrics on all operating systems.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
```

- **Root Base Size:** `16px` (`html { font-size: 16px; }`)
- **Rendering Enhancements:**
  ```css
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  ```

### 3.2 Strict Typography Scale

| Element / Class | Font Size | Weight | Line Height | Letter Spacing | Color | Purpose / Selector |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | `clamp(2.5rem, 5vw, 4.25rem)` (Mobile: `2.25rem`) | `700` | `1.06` | `-0.035em` | `--text-primary` | Main page title (`.hero-title`) |
| **Section H2** | `clamp(2rem, 3.2vw, 2.75rem)` | `700` | `1.15` | `-0.025em` | `--text-primary` | Primary section titles (`.section-heading`) |
| **Modal Title** | `1.75rem` (28px) | `700` | `1.2` | `-0.025em` | `--text-primary` | Dialog title heading (`.modal-title`) |
| **Card / Case H3** | `1.5rem` (24px) | `600` | `1.25` | `-0.025em` | `--text-primary` | Case study heading (`.project-case-item h3`) |
| **Service Title** | `1.25rem` (20px) | `600` | `1.3` | `-0.01em` | `--text-primary` | Service name (`.service-name`), partner title |
| **Hero Metric Val** | `2rem` (32px) | `700` | `1.1` | `-0.03em` | `--text-primary` | Stat counters (`.metric-val`) |
| **Lead Subheading** | `1.125rem` – `1.25rem` | `400` | `1.6` | `0` | `--text-secondary` | Section subheads (`.section-subheading`, `.hero-description`) |
| **Section Item H3** | `1.125rem` (18px) | `600` | `1.35` | `-0.01em` | `--text-primary` | Process title, hurdle title (`.hurdle-row h3`) |
| **Body Standard** | `1rem` (16px) | `400` | `1.65` | `0` | `--text-secondary` | General paragraph text, service summaries |
| **UI Interactive** | `0.9375rem` (15px) | `600` / `500` | `1.5` | `0` | `--text-primary` | Buttons, navigation links, inputs, form values |
| **Section Index** | `0.75rem` (12px) | `600` | `1.2` | `+0.08em` | `--text-muted` | Uppercase tag (`.section-index`, e.g. `01 / ABOUT`) |
| **Metadata & Tags** | `0.8125rem` (13px) | `500` | `1.4` | `0` | `--text-muted` | Badges, date stamps, category markers |
| **Error Feedback** | `0.75rem` (12px) | `400` | `1.3` | `0` | `--brand-danger` | Form error captions (`.field-error-msg`) |

---

## 4. Spacing, Grids & Layout Architecture

### 4.1 Global Layout Containers
- **Main Container:**
  ```css
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 32px;
  }
  ```
- **Editorial Narrow Container (Hero / Focus areas):**
  ```css
  .hero-container {
    max-width: 900px;
  }
  ```

### 4.2 Section Spacing Matrix
- **Hero Section:** `padding: 88px 0 64px;`
- **Standard Content Sections (`#about`, `#services`, `#process`, `#partners`, `#projects`, `#contact`):**  
  `padding: 96px 0;`  
  Divided strictly by `border-bottom: 1px solid var(--border-subtle);`
- **Footer Block:** `padding: 72px 0 40px;`
- **Section Headers:** `margin-bottom: 48px;`

### 4.3 Structural Grid Patterns

```
1. Hero Metrics Strip (4-Col Grid):
   [ Metric 1 ]   [ Metric 2 ]   [ Metric 3 ]   [ Metric 4 ]
   border-top: 1px solid var(--border-subtle); padding-top: 36px; gap: 32px;

2. Split Narrative Layout (About / Contact):
   [ Left: Narrative Headline & Intro (1fr) ]  --- 72px Gap ---  [ Right: Structured Rows (1.1fr) ]

3. Directory Rows (Services):
   [ Col 1: Name (280px) ]  [ Col 2: Summary (1fr) ]  [ Col 3: Key Deliverables (280px) ]
   padding: 36px 0; border-bottom: 1px solid var(--border-subtle);

4. Horizontal Progression Flow (Process):
   [ Step 1 ]      [ Step 2 ]      [ Step 3 ]      [ Step 4 ]      [ Step 5 ]
   border-top: 2px solid var(--text-primary); padding-top: 20px; gap: 32px;

5. Editorial Case Studies Grid:
   [ Project Case Item 1 (1fr) ]  --- 48px Gap ---  [ Project Case Item 2 (1fr) ]
```

---

## 5. Component Construction Specifications

### 5.1 Top Navigation Bar (`.navbar`)
- **Structure:** `position: sticky; top: 0; z-index: 100; height: 70px;`
- **Surface:** `background: var(--bg-surface); border-bottom: 1px solid var(--border-subtle);`
- **Scroll Transition:** Adds class `.scrolled` when `window.scrollY > 15` with `box-shadow: 0 1px 6px rgba(0, 0, 0, 0.06);`.
- **Nav Links:** `font-size: 0.9375rem; font-weight: 500; color: var(--text-secondary); gap: 28px;`  
  Hover: `color: var(--text-primary);`

### 5.2 Buttons & Action Triggers

```css
/* Base Button Geometry */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 0.9375rem;
  font-weight: 600;
  padding: 10px 20px;
  border-radius: var(--radius-sm); /* 4px */
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

/* Primary Action Button */
.btn-primary {
  background: var(--brand-primary);       /* #0F52BA */
  color: #FFFFFF;
  border: 1px solid var(--brand-primary);
}
.btn-primary:hover {
  background: var(--brand-primary-hover); /* #0B3F91 */
  border-color: var(--brand-primary-hover);
}

/* Secondary Action Button (Architectural Outline) */
.btn-secondary {
  background: transparent;
  color: var(--text-primary);             /* #14171F */
  border: 1px solid var(--border-strong); /* #C8C4B7 */
}
.btn-secondary:hover {
  background: var(--bg-subtle);           /* #F2EFEB */
  border-color: var(--text-primary);
}

/* Compact Button Variation */
.btn-sm {
  padding: 7px 14px;
  font-size: 0.875rem;
}

/* Editorial Text Link */
.text-link {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--brand-primary);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.text-link:hover {
  text-decoration: underline;
}
```

### 5.3 Filter Tabs Navigation (`.category-filter-nav`)
- **Container:** `display: flex; gap: 24px; border-bottom: 1px solid var(--border-subtle); margin-bottom: 36px; overflow-x: auto;`
- **Tab Base:** `padding-bottom: 14px; font-size: 0.9375rem; font-weight: 500; color: var(--text-muted); cursor: pointer;`
- **Active State (`.active`):**  
  `color: var(--text-primary); font-weight: 600;`  
  Underline marker: `::after { content: ""; position: absolute; bottom: -1px; left: 0; right: 0; height: 2px; background: var(--text-primary); }`

### 5.4 Form Controls & Validation
- **Form Layout:** 2-column grid (`gap: 20px;`) collapsing to 1-column on mobile.
- **Label:** `font-size: 0.875rem; font-weight: 600; color: var(--text-primary); margin-bottom: 6px;`
- **Input / Select / Textarea Base:**
  ```css
  padding: 11px 14px;
  font-family: inherit;
  font-size: 0.9375rem;
  color: var(--text-primary);
  background: var(--bg-surface);
  border: 1px solid var(--border-strong); /* #C8C4B7 */
  border-radius: var(--radius-sm);        /* 4px */
  transition: border-color 0.15s ease;
  ```
- **Focus State:** `border-color: var(--brand-primary); outline: none;`
- **Error State (`.error`):** `border-color: var(--brand-danger);` with associated `.field-error-msg` (`color: #D93829; font-size: 0.75rem; margin-top: 4px;`).

### 5.5 Modal Dialog Architecture
- **Backdrop:** `background: rgba(18, 22, 30, 0.45); position: fixed; inset: 0; z-index: 150; display: grid; place-items: center; padding: 24px;`
- **Dialog Container:**  
  `background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); max-width: 680px; max-height: 88vh; box-shadow: 0 16px 40px rgba(0,0,0,0.12);`
- **Close Button:** `top: 20px; right: 20px; width: 32px; height: 32px; border-radius: 4px;` Hover: `background: var(--bg-subtle);`
- **Body Scroll Lock:** When open, `document.body` MUST receive `.modal-open` (`overflow: hidden;`).

### 5.6 WhatsApp Action Desk (FAB & Dialog)
- **Desktop Position:** `fixed; bottom: 28px; right: 28px; z-index: 90;`
- **Style:** `background: var(--whatsapp-green); color: #FFFFFF; padding: 10px 18px; border-radius: 4px; font-size: 0.875rem; font-weight: 600;`
- **Mobile Adaptive (< 768px):** Collapses to a circular floating icon button (`width: 48px; height: 48px; border-radius: 50%; padding: 0;`).

---

## 6. Accessibility, Motion & Interaction Contracts

### 6.1 Keyboard Navigation & Focus Rings
Every interactive element (`button`, `a`, `input`, `select`, `textarea`, `[tabindex="0"]`) MUST implement:
```css
:focus-visible {
  outline: 2px solid var(--brand-primary);
  outline-offset: 2px;
}
```

### 6.2 Motion Budget & Transitions
- **Hover Transitions:** Strictly `0.15s ease` on `background-color`, `border-color`, and `color`.
- **Entrance Animation:** Subtractive fade-in (`0.2s ease`):
  ```css
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(4px); }
    to { opacity: 1; transform: translateY(0); }
  }
  ```
- **Reduced Motion Contract:**
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
    html {
      scroll-behavior: auto;
    }
  }
  ```

---

## 7. Responsive Breakpoint Specification

```
Desktop Wide (Default):  > 1024px  (Full multi-column grids, complete navigation)
Tablet Breakpoint:       <= 1024px (2-col metrics, 1-col about, 1-col process, 2-col partners)
Mobile Breakpoint:       <= 768px  (Single column stack, hamburger menu, circular WhatsApp FAB)
```

### 7.1 Breakpoint 1024px Adjustments
- `.hero-metrics-strip` switches to `repeat(2, 1fr)`.
- `.about-split-layout` collapses to single column (`gap: 48px;`).
- `.service-row` collapses from 3-column split to single column (`gap: 16px;`).
- `.process-flow-cols` switches from 5 columns to vertical stack.
- `.partners-directory-grid` switches to 2 columns.
- `.projects-editorial-grid` switches to 1 column.
- `.footer-layout` collapses to 2-column grid.

### 7.2 Breakpoint 768px Adjustments
- `.nav-links` and desktop action CTA hide; `.mobile-menu-toggle` displays.
- `.mobile-drawer` handles navigation dropdown.
- `.hero-title` reduces to `2.25rem`.
- `.hero-metrics-strip` collapses to 1 column (`gap: 20px;`).
- `.form-grid-2` collapses to 1 column.
- `.footer-layout` collapses to 1 column.
- `.whatsapp-fab span` hides; FAB transforms to circular `48px` action circle.

---

## 8. Developer Blueprint & Checklist for New Features

Whenever you add a new page, section, component, or dialog to **Fund The Idea**, verify compliance against this checklist:

1. [ ] **Color Tokens Only:** Did you use `var(--bg-canvas)`, `var(--bg-surface)`, `var(--border-subtle)`, etc., rather than ad-hoc hex values?
2. [ ] **Font Family:** Is text inheriting `var(--font-sans)` with Instrument Sans?
3. [ ] **No Card-Traps:** Is the content open, separated by subtle borders (`1px solid var(--border-subtle)`), rather than boxed into floating bubble cards?
4. [ ] **Border Radius Constraint:** Are all button and input corners exactly `4px` (`--radius-sm`) and dialogs `6px` (`--radius-md`)?
5. [ ] **Section Header Pacing:** Does the section begin with a `.section-index` (e.g. `07 / FAQ`), a bold H2 `.section-heading`, and an optional `.section-subheading`?
6. [ ] **Hover & Focus States:** Does every clickable element feature a `0.15s ease` transition and an accessible `:focus-visible` ring?
7. [ ] **Accessibility:** Are interactive custom cards equipped with `tabindex="0"`, `role="button"`, and both click and Enter/Space keyboard triggers?
8. [ ] **Mobile Parity:** Does the component fluidly adapt at `1024px` and `768px` breakpoints?


