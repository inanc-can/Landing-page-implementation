---
name: Industrial Fresh
colors:
  surface: '#f6f9ff'
  surface-dim: '#d4dbe2'
  surface-bright: '#f6f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eef4fc'
  surface-container: '#e8eef6'
  surface-container-high: '#e3e9f1'
  surface-container-highest: '#dde3eb'
  on-surface: '#161c22'
  on-surface-variant: '#414846'
  inverse-surface: '#2b3137'
  inverse-on-surface: '#ebf1f9'
  outline: '#717976'
  outline-variant: '#c1c8c4'
  surface-tint: '#43655c'
  primary: '#01261f'
  on-primary: '#ffffff'
  primary-container: '#1a3c34'
  on-primary-container: '#83a69c'
  inverse-primary: '#aacec3'
  secondary: '#a04100'
  on-secondary: '#ffffff'
  secondary-container: '#fe6b00'
  on-secondary-container: '#572000'
  tertiary: '#122421'
  on-tertiary: '#ffffff'
  tertiary-container: '#283a36'
  on-tertiary-container: '#8fa49f'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c5eadf'
  primary-fixed-dim: '#aacec3'
  on-primary-fixed: '#00201a'
  on-primary-fixed-variant: '#2b4d44'
  secondary-fixed: '#ffdbcc'
  secondary-fixed-dim: '#ffb693'
  on-secondary-fixed: '#351000'
  on-secondary-fixed-variant: '#7a3000'
  tertiary-fixed: '#d2e7e2'
  tertiary-fixed-dim: '#b6cbc6'
  on-tertiary-fixed: '#0c1f1c'
  on-tertiary-fixed-variant: '#384a47'
  background: '#f6f9ff'
  on-background: '#161c22'
  surface-variant: '#dde3eb'
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Work Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-bold:
    fontFamily: Work Sans
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Work Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 20px
  margin-mobile: 16px
  margin-desktop: 32px
---

## Brand & Style

The design system is built on the "Industrial Fresh" aesthetic, merging the grit of Munich's Großmarkthalle with the vitality of organic produce. The personality is utilitarian, high-reliability, and fast-paced, catering to professional chefs, wholesalers, and logistics managers who operate in high-pressure environments.

The style is a hybrid of **Minimalism** and **Brutalism**. It utilizes heavy structural lines, clear information hierarchy, and high-contrast accents to ensure legibility in low-light or busy kitchen settings. By stripping away decorative fluff and focusing on raw, functional surfaces, the system communicates a "no-nonsense" professional tool that honors the tradition of food trade while leveraging modern sustainability.

## Colors

This design system uses a palette grounded in environmental stewardship and industrial efficiency.

- **Primary (Forest Green):** A deep, authoritative green used for headers, primary actions, and brand-critical elements. It signals sustainability without being pastoral.
- **Secondary (Carrot Orange):** A high-visibility, "flash-sale" orange. Reserved exclusively for urgency, stock alerts, price drops, and "Rescue Now" calls to action.
- **Tertiary (Stone Slate):** A muted, cool-toned green-gray used for secondary UI elements and supporting iconography.
- **Neutral (Concrete Grays):** A scale of grays ranging from #F1F5F9 (Warehouse Floor) to #1E293B (Iron Beam), providing a clean, architectural backdrop that mimics wholesale environments.

## Typography

The typography strategy prioritizes instant scannability. **Space Grotesk** is used for headlines to provide a technical, geometric edge that feels modern and precise. For all functional text, body copy, and data tables, **Work Sans** is employed due to its exceptional readability and neutral, professional tone.

Key emphasis is placed on "Label-Bold" for status indicators and inventory counts, using uppercase styling to mimic industrial stencil markings.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy on desktop (12 columns) and a fluid 4-column grid on mobile. The system uses an 8px rhythmic scale to maintain structural discipline.

In professional B2B contexts, information density is favored over excessive white space. Containers should feel sturdy and packed, much like a well-organized crate. Use `lg` and `xl` spacing only for separating major sections; internal component spacing should stay within the `xs` to `md` range to keep critical data "above the fold."

## Elevation & Depth

To maintain the "Industrial" feel, this design system avoids soft, organic shadows. Instead, it uses **Tonal Layers** and **Bold Borders**.

- **Surface Levels:** Use varying shades of Concrete Gray to denote hierarchy. The background is the lightest shade, while active cards and modals use a pure white surface.
- **Borders:** All interactive elements (cards, inputs) utilize a 1px or 2px solid border in a medium-gray tone (#CBD5E1). 
- **Active State:** When an element is focused or hovered, the border thickness remains the same but transitions to the Primary Forest Green or Secondary Carrot Orange.
- **Shadows:** Only used for "Floating Action Buttons" or "Critical Modals." These are "Hard Shadows"—sharp, low-blur offsets that feel like physical objects resting on a surface.

## Shapes

The shape language is "Soft-Industrial." By using a **0.25rem (4px)** base radius, we avoid the aggressive nature of sharp 90-degree corners while maintaining a sense of structural rigidity and "tool-like" efficiency. This subtle rounding suggests precision engineering rather than consumer-softness. Large containers like product cards should never exceed 8px (0.5rem) corner radius.

## Components

- **Buttons:** Primary buttons are solid Forest Green with white text, utilizing a rectangular shape with minimal rounding. Flash-sale buttons use Carrot Orange. Secondary buttons use a heavy 2px border with no fill.
- **Chips / Badges:** Used for food categories (e.g., "Organic," "Local") and shelf-life alerts. Use high-contrast backgrounds with "Label-Bold" typography.
- **Lists & Tables:** The heart of the marketplace. Use "Concrete" background stripes (Zebra striping) for readability. Dividers should be 1px Slate.
- **Input Fields:** Heavy borders with 16px internal padding. Labels must always be visible (never floating) to ensure clarity in fast-paced entry.
- **Inventory Cards:** These should look like stylized shipping manifests. Use a vertical layout with a clear "Expiry" countdown in Carrot Orange.
- **Additional Components:**
    - **Freshness Gauge:** A linear progress bar showing remaining shelf life.
    - **Munich Origin Badge:** A small iconographic element for local Bavaria-sourced goods, adding that "local charm."