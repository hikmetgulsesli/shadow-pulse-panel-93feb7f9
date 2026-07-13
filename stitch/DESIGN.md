---
name: Technical Utility
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#c2c6d6'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#8c909f'
  outline-variant: '#424754'
  surface-tint: '#adc6ff'
  primary: '#adc6ff'
  on-primary: '#002e6a'
  primary-container: '#4d8eff'
  on-primary-container: '#00285d'
  inverse-primary: '#005ac2'
  secondary: '#b7c8e1'
  on-secondary: '#213145'
  secondary-container: '#3a4a5f'
  on-secondary-container: '#a9bad3'
  tertiary: '#ffb786'
  on-tertiary: '#502400'
  tertiary-container: '#df7412'
  on-tertiary-container: '#461f00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#d3e4fe'
  secondary-fixed-dim: '#b7c8e1'
  on-secondary-fixed: '#0b1c30'
  on-secondary-fixed-variant: '#38485d'
  tertiary-fixed: '#ffdcc6'
  tertiary-fixed-dim: '#ffb786'
  on-tertiary-fixed: '#311400'
  on-tertiary-fixed-variant: '#723600'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  headline-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.02em
  label-bold:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 12px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-padding: 16px
  gutter: 8px
  component-gap: 4px
  section-margin: 24px
---

## Brand & Style

The design system is engineered for high-density environments where information clarity and functional speed are paramount. It adopts a **Minimalist-Professional** aesthetic, stripping away decorative elements to focus on data hierarchy and system state.

The interface should feel like a precision instrument: cold, objective, and reliable. It is intended for expert users—developers, system administrators, and technical operators—who prioritize scannability and low latency over visual flourish. The aesthetic avoids gradients and soft shadows in favor of crisp edges, subtle tonal shifts, and strict structural alignment.

## Colors

The palette is anchored in a deep Slate and Navy spectrum to minimize eye strain during extended use. 

- **Primary Action:** A high-visibility Blue (#3B82F6) reserved strictly for interactive elements and active states.
- **Surface Strategy:** Use a tiered dark approach. The base background is the darkest (#0F172A), while secondary surfaces and panels use a slightly lighter Slate (#1E293B) to create subtle depth.
- **Semantic Accents:** Status indicators must be vibrant and high-contrast against the dark backgrounds to ensure immediate recognition of system health. Green, Amber, and Red are used sparingly but boldly.
- **Borders:** Use a low-contrast Slate (#334155) for structural divisions to maintain high density without visual clutter.

## Typography

This design system utilizes **Inter** for all primary interface elements due to its exceptional legibility in small, high-density layouts. **JetBrains Mono** is introduced for secondary technical data, such as timestamps, ID strings, and status codes, providing a distinct visual "type" for raw data vs. UI labels.

Text treatment should be conservative. Use `label-bold` for table headers and section titles to create clear horizontal anchors. Scale is kept tight: most interface text should reside between 11px and 14px to maximize data throughput per screen.

## Layout & Spacing

The layout follows a **Strict Fluid Grid** model based on a 4px baseline unit. In this design system, "Compact" is the default state. 

- **Density:** Padding inside components (like table cells or list items) is minimized to 4px or 8px.
- **Alignment:** All elements must snap to the grid. Use 8px gutters between functional modules.
- **Breakpoints:**
  - **Desktop (1280px+):** Multi-column dashboard view with persistent sidebars.
  - **Tablet (768px - 1279px):** Content reflows to a single column; sidebars collapse into a drawer.
  - **Mobile (<767px):** Full-width modules; horizontal scrolling enabled for wide data tables to preserve data integrity.

## Elevation & Depth

This design system avoids traditional shadows to maintain a "flat utility" feel. Depth is communicated through **Tonal Layering** and **1px Borders**.

- **Level 0 (Background):** #0F172A. The canvas.
- **Level 1 (Card/Panel):** #1E293B with a 1px border of #334155.
- **Level 2 (Popovers/Modals):** #1E293B with a 1px border of #475569 and a very subtle 8px blur shadow (0% offset) to provide separation from the primary surface.
- **Interaction:** Hover states are indicated by shifting the background color 5% lighter, rather than "lifting" the element.

## Shapes

The shape language is **Soft-Square**. A consistent 0.25rem (4px) radius is applied to all buttons, input fields, and panels. This provides just enough softening to prevent the UI from feeling aggressive while maintaining the rigid, professional structure of a technical tool. Status pips and iconography remain geometric.

## Components

### Buttons
- **Primary:** Solid #3B82F6 background, white text. No gradient.
- **Secondary:** Outline #334155 with #94A3B8 text. 
- **Size:** Small (28px height) for density, Medium (36px) for primary page actions.

### Status Indicators (Chips)
- Small, rectangular chips with 2px radius. 
- Use a low-opacity version of the status color for the background (e.g., 15% Green) and a high-opacity version for the text and a leading 6px dot icon.

### Data Tables
- The core of the system. Rows must have a fixed height (32px or 40px). 
- Subtle zebra-striping or a 1px bottom border (#1E293B) to guide the eye. 
- Column headers use `label-bold` with #64748B text color.

### Input Fields
- Dark backgrounds (#0F172A) with a #334155 border. 
- On focus, the border changes to Primary Blue (#3B82F6) with a 0 0 0 1px glow.

### Cards & Containers
- No padding between the container edge and its internal header. Headers should have a distinct background (#1E293B) and be separated from the body by a 1px line.