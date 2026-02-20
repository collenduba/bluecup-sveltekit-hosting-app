# Glassmorphism Design System Style Guide

**Track:** UI/UX Audit & Modernization  
**Phase:** Phase 1 - Design System Foundation  
**Date:** 2026-02-18

## Overview

This style guide documents the glassmorphism design tokens and their usage throughout the Bluecup SvelteKit boilerplate. The design system is built on top of Skeleton Labs v4, leveraging its theming system while adding comprehensive glassmorphism support.

## Design Philosophy

**Modern Glassmorphism** is characterized by:
- **Translucency:** Semi-transparent surfaces that reveal content behind
- **Backdrop Blur:** Frosted glass effect using CSS backdrop-filter
- **Layered Depth:** Shadows and borders create visual hierarchy
- **Gradient Accents:** Vibrant gradients add visual interest
- **Light & Airy:** Bright, modern aesthetic with subtle depth

## Design Tokens

### 1. Backdrop Blur Tokens

Blur values for creating the frosted glass effect.

| Token | Value | Usage |
|-------|-------|-------|
| `--blur-xs` | 4px | Subtle blur for minimal glass effect |
| `--blur-sm` | 8px | Light blur for cards and panels |
| `--blur-md` | 12px | Medium blur for standard glass surfaces |
| `--blur-lg` | 16px | Strong blur for prominent elements |
| `--blur-xl` | 24px | Very strong blur for overlays |
| `--blur-2xl` | 40px | Extreme blur for modal backdrops |
| `--blur-3xl` | 64px | Maximum blur for special effects |

**Example:**
```css
.glass-panel {
  backdrop-filter: blur(var(--blur-md));
  -webkit-backdrop-filter: blur(var(--blur-md)); /* Safari support */
}
```

### 2. Glass Surface Colors

Translucent background colors for light and dark modes.

#### Light Mode
| Token | Value | Usage |
|-------|-------|-------|
| `--glass-surface-xs` | rgba(255, 255, 255, 0.65) | Minimal transparency |
| `--glass-surface-sm` | rgba(255, 255, 255, 0.7) | Light transparency |
| `--glass-surface-md` | rgba(255, 255, 255, 0.75) | Standard glass |
| `--glass-surface-lg` | rgba(255, 255, 255, 0.8) | High opacity |
| `--glass-surface-xl` | rgba(255, 255, 255, 0.85) | Near opaque |

#### Dark Mode
| Token | Value | Usage |
|-------|-------|-------|
| `--glass-surface-xs-dark` | rgba(16, 22, 34, 0.65) | Minimal transparency |
| `--glass-surface-sm-dark` | rgba(16, 22, 34, 0.7) | Light transparency |
| `--glass-surface-md-dark` | rgba(16, 22, 34, 0.75) | Standard glass |
| `--glass-surface-lg-dark` | rgba(16, 22, 34, 0.8) | High opacity |
| `--glass-surface-xl-dark` | rgba(16, 22, 34, 0.85) | Near opaque |

**Example:**
```css
.card {
  background-color: var(--glass-surface-md);
}

.dark .card {
  background-color: var(--glass-surface-md-dark);
}
```

### 3. Gradient Presets

Pre-defined gradient combinations for accents and highlights.

#### Primary Gradient (Blue to Violet)
```css
--gradient-primary-start: oklch(57.32% 0.21 258.29deg);
--gradient-primary-end: oklch(46.06% 0.17 257.78deg);
--gradient-primary-accent: oklch(69.52% 0.15 254.28deg);
```

#### Secondary Gradient (Purple to Pink)
```css
--gradient-secondary-start: oklch(55.48% 0.2 302.75deg);
--gradient-secondary-end: oklch(45.39% 0.21 299.6deg);
--gradient-secondary-accent: oklch(78.51% 0.09 303.57deg);
```

#### Accent Gradient (Cyan to Blue)
```css
--gradient-accent-start: oklch(80% 0.15 200deg);
--gradient-accent-end: oklch(60% 0.2 240deg);
--gradient-accent-accent: oklch(90% 0.1 220deg);
```

**Example:**
```css
.primary-button {
  background: linear-gradient(
    135deg,
    var(--gradient-primary-start) 0%,
    var(--gradient-primary-end) 100%
  );
}
```

### 4. Shadow Tokens for Depth

Layered shadows create depth in glassmorphism design.

| Token | Usage |
|-------|-------|
| `--shadow-glass-xs` | Minimal depth for subtle elevation |
| `--shadow-glass-sm` | Light depth with inner highlight |
| `--shadow-glass-md` | Standard depth for cards |
| `--shadow-glass-lg` | Prominent depth for floating elements |
| `--shadow-glass-xl` | Strong depth for modals |
| `--shadow-glass-2xl` | Maximum depth for overlays |

**Example:**
```css
.floating-card {
  box-shadow: var(--shadow-glass-md);
}
```

### 5. Border Radius Tokens

Consistent rounding for modern, friendly aesthetic.

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-base` | 0.75rem | Standard components |
| `--radius-container` | 1rem | Cards, panels, containers |

### 6. Focus Indicators (Accessibility)

Enhanced focus rings for keyboard navigation accessibility.

```css
--focus-ring-color: oklch(57.32% 0.21 258.29deg); /* primary-500 */
--focus-ring-offset: 2px;
--focus-ring-width: 3px;
--focus-ring-shadow: 
  0 0 0 var(--focus-ring-offset) var(--color-background),
  0 0 0 calc(var(--focus-ring-offset) + var(--focus-ring-width)) var(--focus-ring-color);
```

**Usage:**
```css
button:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring-shadow);
  border-radius: var(--radius-base);
}
```

### 7. Transition Tokens

Consistent animation timing for smooth interactions.

```css
--transition-duration: 200ms;
--transition-timing: ease-in-out;
```

**Example:**
```css
.card {
  transition: all var(--transition-duration) var(--transition-timing);
}
```

## Utility Classes

### Glass Surfaces

```html
<!-- Light glass surface -->
<div class="glass-surface-md">
  Content here
</div>

<!-- Dark mode automatically applied via .dark class -->
<div class="dark glass-surface-md">
  Content here
</div>
```

### Gradient Backgrounds

```html
<div class="gradient-primary">Primary Gradient</div>
<div class="gradient-secondary">Secondary Gradient</div>
<div class="gradient-accent">Accent Gradient</div>
<div class="gradient-warm">Warm Gradient</div>
<div class="gradient-cool">Cool Gradient</div>
```

### Glass Cards

```html
<div class="glass-card">
  <h3>Card Title</h3>
  <p>Card content</p>
</div>
```

### Gradient Text

```html
<h1 class="gradient-text">Gradient Headline</h1>
```

### Enhanced Focus

```html
<button class="focus-visible-enhanced">
  Accessible Button
</button>
```

## Accessibility Guidelines

### 1. Color Contrast

All text must meet WCAG 2.1 AA contrast requirements:
- **Normal text:** 4.5:1 contrast ratio minimum
- **Large text (18px+ or 14px+ bold):** 3:1 contrast ratio minimum

**High Contrast Variants:**
```css
--contrast-text-primary: #1a1a1a;    /* 16:1 on white */
--contrast-text-secondary: #4a4a4a;  /* 7:1 on white */
--contrast-text-tertiary: #6a6a6a;   /* 4.5:1 on white */
--contrast-text-inverse: #ffffff;    /* 21:1 on black */
```

### 2. Reduced Motion

Respect user preferences for reduced motion:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

**Implementation:**
- All transitions use `--transition-duration` variable
- Set to `0ms` when reduced motion is preferred
- Animations disabled for users with vestibular disorders

### 3. Focus Indicators

All interactive elements must have visible focus indicators:
- **Minimum size:** 3px outline
- **Color:** High contrast (primary-500)
- **Offset:** 2px from element for clarity

**Example:**
```css
button:focus-visible {
  box-shadow: var(--focus-ring-shadow);
}
```

### 4. Touch Targets

All interactive elements must have minimum 44x44px touch targets:

```css
button, a, input, select, textarea {
  min-height: 44px;
  min-width: 44px;
}
```

## Usage Best Practices

### 1. Layering Strategy

Use glassmorphism layers to create visual hierarchy:

```
Layer 1 (Bottom): Background gradient/image
Layer 2: Glass surface with --blur-lg
Layer 3: Content with --glass-surface-md
Layer 4 (Top): Interactive elements with shadows
```

### 2. Performance Considerations

**Backdrop Filter Performance:**
- Use `backdrop-filter` sparingly on mobile devices
- Combine with `will-change: transform` for smoother rendering
- Test on older devices (iOS Safari 15+, Android Chrome 90+)

**Example:**
```css
.glass-panel {
  backdrop-filter: blur(var(--blur-md));
  will-change: transform; /* Hint to browser */
}
```

### 3. Fallbacks for Older Browsers

Provide fallbacks for browsers without backdrop-filter support:

```css
.glass-panel {
  background-color: var(--glass-surface-md);
  backdrop-filter: blur(var(--blur-md));
  -webkit-backdrop-filter: blur(var(--blur-md));
  /* Fallback for unsupported browsers */
  @supports not (backdrop-filter: blur(12px)) {
    background-color: var(--color-surface-100);
  }
}
```

### 4. Dark Mode Support

Always provide dark mode variants:

```css
.glass-card {
  background-color: var(--glass-surface-md);
  border-color: var(--glass-border-light);
}

.dark .glass-card {
  background-color: var(--glass-surface-md-dark);
  border-color: var(--glass-border-dark);
}
```

## Component Examples

### Button with Glassmorphism

```svelte
<button class="glass-surface-md hover:glass-surface-lg focus-visible-enhanced transition-all duration-200">
  Click Me
</button>
```

### Card with Gradient Border

```svelte
<div class="glass-card relative overflow-hidden">
  <div class="absolute inset-0 gradient-primary opacity-10"></div>
  <div class="relative p-6">
    <h3 class="text-xl font-bold">Card Title</h3>
    <p class="text-surface-600">Card content</p>
  </div>
</div>
```

### Navigation Bar

```svelte
<nav class="glass-surface-sm sticky top-0 z-50 border-b border-glass-border-light">
  <div class="max-w-7xl mx-auto px-4 py-4">
    <!-- Navigation content -->
  </div>
</nav>
```

### Modal Backdrop

```svelte
<div class="fixed inset-0 glass-surface-xl z-50 flex items-center justify-center">
  <div class="glass-card p-8 max-w-md">
    <!-- Modal content -->
  </div>
</div>
```

## Testing Checklist

Before deploying glassmorphism changes:

- [ ] Test on iOS Safari 15+ (backdrop-filter support)
- [ ] Test on Android Chrome 90+ (backdrop-filter support)
- [ ] Test with reduced motion enabled
- [ ] Test keyboard navigation (focus indicators visible)
- [ ] Test with screen reader (ARIA labels present)
- [ ] Test color contrast (WCAG AA compliance)
- [ ] Test touch targets (44x44px minimum)
- [ ] Test dark mode (all surfaces have variants)
- [ ] Test performance on mobile devices
- [ ] Test with browser zoom (200%)

## Browser Support

| Browser | Version | Support |
|---------|---------|---------|
| Safari | 15+ | ✅ Full |
| Chrome | 90+ | ✅ Full |
| Firefox | 103+ | ✅ Full |
| Edge | 90+ | ✅ Full |
| iOS Safari | 15+ | ✅ Full |
| Android Chrome | 90+ | ✅ Full |

**Note:** Browsers without backdrop-filter support will see solid backgrounds (graceful degradation).

---

**Next Steps:**
- Apply glassmorphism tokens to core components (Phase 2)
- Implement accessibility improvements (Phases 2-6)
- Test and verify WCAG 2.1 AA compliance (Phase 6)
