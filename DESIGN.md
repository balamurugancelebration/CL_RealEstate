---
version: "alpha"
name: "Velora Properties | Architecture"
description: "Shape Architecture Feature Section is designed for highlighting product capabilities and value points. Key features include reusable structure, responsive behavior, and production-ready presentation. It is suitable for component libraries and responsive product interfaces."
colors:
  primary: "#F97316"
  secondary: "#78716C"
  tertiary: "#FFB31A"
  neutral: "#78716C"
  surface: "#78716C"
  text-primary: "#78716C"
  text-secondary: "#292524"
  border: "#D6D3D1"
  accent: "#F97316"
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: "236.16px"
    fontWeight: 500
    lineHeight: "177.12px"
    letterSpacing: "-0.05em"
    textTransform: "uppercase"
  body-md:
    fontFamily: "Inter"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "16px"
  label-md:
    fontFamily: "Inter"
    fontSize: "10px"
    fontWeight: 400
    lineHeight: "15px"
    letterSpacing: "2px"
    textTransform: "uppercase"
rounded:
  md: "0px"
spacing:
  base: "4px"
  sm: "4px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  gap: "8px"
  section-padding: "32px"
components:
  button-secondary:
    textColor: "{colors.secondary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "2px"
---

## Overview

- **Composition cues:**
  - Layout: Flex
  - Content Width: Bounded
  - Framing: Open
  - Grid: Minimal

## Colors

The color system uses light mode with #F97316 as the main accent and #78716C as the neutral foundation.

- **Primary (#F97316):** Main accent and emphasis color.
- **Secondary (#78716C):** Supporting accent for secondary emphasis.
- **Tertiary (#FFB31A):** Reserved accent for supporting contrast moments.
- **Neutral (#78716C):** Neutral foundation for backgrounds, surfaces, and supporting chrome.

- **Usage:** Surface: #78716C; Text Primary: #78716C; Text Secondary: #292524; Border: #D6D3D1; Accent: #F97316

- **Gradients:** bg-gradient-to-b from-stone-800 to-stone-400, bg-gradient-to-tr from-brand-orange/10 to-transparent

## Typography

Typography relies on Inter across display, body, and utility text.

- **Display (`display-lg`):** Inter, 236.16px, weight 500, line-height 177.12px, letter-spacing -0.05em, uppercase.
- **Body (`body-md`):** Inter, 12px, weight 400, line-height 16px.
- **Labels (`label-md`):** Inter, 10px, weight 400, line-height 15px, letter-spacing 2px, uppercase.

## Layout

Layout follows a flex composition with reusable spacing tokens. Preserve the flex, bounded structural frame before changing ornament or component styling. Use 4px as the base rhythm and let larger gaps step up from that cadence instead of introducing unrelated spacing values.

Treat the page as a flex / bounded composition, and keep that framing stable when adding or remixing sections.

- **Layout type:** Flex
- **Content width:** Bounded
- **Base unit:** 4px
- **Scale:** 4px, 16px, 24px, 32px, 48px
- **Section padding:** 32px
- **Gaps:** 8px, 32px, 48px, 80px

## Elevation & Depth

Depth is communicated through elevated, border contrast, and reusable shadow or blur treatments. Keep those recipes consistent across hero panels, cards, and controls so the page reads as one material system.

Surfaces should read as elevated first, with borders, shadows, and blur only reinforcing that material choice.

- **Surface style:** Elevated
- **Borders:** 1px #D6D3D1; 1px #A8A29E; 1px #FFFFFF
- **Shadows:** rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) -20px -20px 60px 0px

### Techniques
- **Gradient border shell:** Use a thin gradient border shell around the main card. Wrap the surface in an outer shell with 0px padding and a 0px radius. Drive the shell with linear-gradient(to right top, rgba(249, 115, 22, 0.1), rgba(0, 0, 0, 0)) so the edge reads like premium depth instead of a flat stroke. Keep the actual stroke understated so the gradient shell remains the hero edge treatment. Inset the real content surface inside the wrapper with a slightly smaller radius so the gradient only appears as a hairline frame.

## Shapes

Shapes rely on a tight radius system anchored by 9999px and scaled across cards, buttons, and supporting surfaces. Icon geometry should stay compatible with that soft-to-controlled silhouette.

Use the radius family intentionally: larger surfaces can open up, but controls and badges should stay within the same rounded DNA instead of inventing sharper or pill-only exceptions.

- **Corner radii:** 9999px
- **Icon treatment:** Linear
- **Icon sets:** Solar

## Components

Anchor interactions to the detected button styles.

### Buttons
- **Secondary:** text #78716C, radius 0px, padding 2px, border 0px 0px 1px solid #D6D3D1.

### Iconography
- **Treatment:** Linear.
- **Sets:** Solar.

## Do's and Don'ts

Use these constraints to keep future generations aligned with the current system instead of drifting into adjacent styles.

### Do
- Do use the primary palette as the main accent for emphasis and action states.
- Do keep spacing aligned to the detected 4px rhythm.
- Do reuse the Elevated surface treatment consistently across cards and controls.
- Do keep corner radii within the detected 9999px family.

### Don't
- Don't introduce extra accent colors outside the core palette roles unless the page needs a new semantic state.
- Don't mix unrelated shadow or blur recipes that break the current depth system.
- Don't exceed the detected minimal motion intensity without a deliberate reason.

## Motion

Motion stays restrained and interface-led across text, layout, and scroll transitions. Timing clusters around 150ms and 20000ms. Easing favors ease and cubic-bezier(0.4. Hover behavior focuses on text changes.

**Motion Level:** minimal

**Durations:** 150ms, 20000ms

**Easings:** ease, cubic-bezier(0.4, 0, 0.2, 1), linear

**Hover Patterns:** text

## WebGL

Reconstruct the graphics as a full-bleed background field using webgl, renderer, alpha, dpr clamp, custom shaders. The effect should read as technical, meditative, and atmospheric: dot-matrix particle field with light gray and sparse spacing. Build it from dot particles + soft depth fade so the effect reads clearly. Animate it as slow breathing pulse. Interaction can react to the pointer, but only as a subtle drift. Preserve dom fallback.

**Id:** webgl

**Label:** WebGL

**Stack:** ThreeJS, WebGL

**Insights:**
  - **Scene:**
    - **Value:** Full-bleed background field
  - **Effect:**
    - **Value:** Dot-matrix particle field
  - **Primitives:**
    - **Value:** Dot particles + soft depth fade
  - **Motion:**
    - **Value:** Slow breathing pulse
  - **Interaction:**
    - **Value:** Pointer-reactive drift
  - **Render:**
    - **Value:** WebGL, Renderer, alpha, DPR clamp, custom shaders

**Techniques:** Dot matrix, Breathing pulse, Pointer parallax, Shader gradients, Noise fields

**Code Evidence:**
  - **HTML reference:**
    - **Language:** html
    - **Snippet:**
      ```html
      <canvas width="1476" height="903" style="display: block; width: 1476px; height: 903px;"></canvas>
      ```
  - **JS reference:**
    - **Language:** js
    - **Snippet:**
      ```
      // --- WebGL Ambient Background Setup (Three.js) ---
      const initWebGL = () => {
          const container = document.getElementById('webgl-container');
          const scene = new THREE.Scene();

          // Using Orthographic camera for a flat 2D shader effect
          const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
          const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
      ```
  - **Renderer setup:**
    - **Language:** js
    - **Snippet:**
      ```
      const scene = new THREE.Scene();

      // Using Orthographic camera for a flat 2D shader effect
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });

      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      …
      ```
  - **Scene setup:**
    - **Language:** js
    - **Snippet:**
      ```
      // --- WebGL Ambient Background Setup (Three.js) ---
      const initWebGL = () => {
          const container = document.getElementById('webgl-container');
          const scene = new THREE.Scene();
      ```

## ThreeJS

Reconstruct the Three.js layer as a full-bleed background field with layered spatial depth that feels technical. Use alpha, dpr clamp renderer settings, orthographic projection, plane geometry, shadermaterial materials, and ambient + key + rim lighting. Motion should read as slow orbital drift, with poster frame + dom fallback.

**Id:** threejs

**Label:** ThreeJS

**Stack:** ThreeJS, WebGL

**Insights:**
  - **Scene:**
    - **Value:** Full-bleed background field with layered spatial depth
  - **Render:**
    - **Value:** alpha, DPR clamp
  - **Camera:**
    - **Value:** Orthographic projection
  - **Lighting:**
    - **Value:** ambient + key + rim
  - **Materials:**
    - **Value:** ShaderMaterial
  - **Geometry:**
    - **Value:** plane
  - **Motion:**
    - **Value:** Slow orbital drift

**Techniques:** Shader materials, Timeline beats, alpha, DPR clamp, Poster frame + DOM fallback

**Code Evidence:**
  - **HTML reference:**
    - **Language:** html
    - **Snippet:**
      ```html
      <canvas width="1476" height="903" style="display: block; width: 1476px; height: 903px;"></canvas>
      ```
  - **JS reference:**
    - **Language:** js
    - **Snippet:**
      ```
      // --- WebGL Ambient Background Setup (Three.js) ---
      const initWebGL = () => {
          const container = document.getElementById('webgl-container');
          const scene = new THREE.Scene();

          // Using Orthographic camera for a flat 2D shader effect
          const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
          const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
      ```
  - **Renderer setup:**
    - **Language:** js
    - **Snippet:**
      ```
      const scene = new THREE.Scene();

      // Using Orthographic camera for a flat 2D shader effect
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });

      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      …
      ```
  - **Scene setup:**
    - **Language:** js
    - **Snippet:**
      ```
      // --- WebGL Ambient Background Setup (Three.js) ---
      const initWebGL = () => {
          const container = document.getElementById('webgl-container');
          const scene = new THREE.Scene();
      ```
