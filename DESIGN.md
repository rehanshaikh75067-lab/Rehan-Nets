# Design Brief

## Direction

Rehan Nets Professional — premium netting solutions provider with emerald green + white clean aesthetic.

## Tone

Professional, trustworthy, modern — refined minimalism with elevated card surfaces and purposeful green accents for trust and growth.

## Differentiation

Emerald green used sparingly only on CTAs and active states; abundant whitespace and subtle card elevation create premium feel without complexity.

## Color Palette

| Token      | OKLCH           | Role           |
| ---------- | --------------- | -------------- |
| background | 0.98 0.01 140   | Clean white |
| foreground | 0.18 0.02 140   | Dark text |
| primary    | 0.58 0.20 140   | Emerald green |
| accent     | 0.58 0.20 140   | Green highlights |
| secondary  | 0.92 0.01 140   | Muted grey |
| muted      | 0.92 0.01 140   | Subtle backgrounds |

## Typography

- Display: Space Grotesk — headlines, hero text, navigation
- Body: Satoshi — paragraphs, descriptions, UI labels
- Scale: hero `text-5xl md:text-7xl font-bold`, h2 `text-4xl font-bold`, body `text-base`

## Elevation & Depth

Card-based hierarchy with shadow elevation: content sits on white background, service cards have subtle shadow-lg, hero section has card-elevated shadow for prominence.

## Structural Zones

| Zone    | Background    | Border | Notes                    |
| ------- | ------------- | ------ | ------------------------ |
| Header  | white (card)  | bottom green | Navigation, logo fixed |
| Hero    | white         | —      | Full-width headline + CTA |
| Services| white         | —      | 4-column card grid       |
| Gallery | muted/30      | —      | Image grid section       |
| Contact | white         | top green   | Form + contact info     |
| Footer  | primary       | —      | Green background         |

## Spacing & Rhythm

Spacious layout (gap-8 between major sections), card padding 2rem, micro-spacing 0.5rem–1rem for component internals; grid gap 1.5rem for service cards and gallery.

## Component Patterns

- Buttons: `.btn-primary` green emerald on white, hover darken, rounded-lg, shadow-md on click
- Cards: `card-elevated` white bg, rounded-xl, shadow-lg, hover lift (shadow-lg → shadow-elevated)
- Links: green text underline on hover

## Motion

- Entrance: fade-in 0.4s on page load
- Hover: card lift (translate-y-1 shadow increase), button bg darken
- Decorative: none (clean, professional)

## Constraints

- Emerald green for CTAs and highlights only — no gradient overlays
- Whitespace abundant (min 3rem section gaps)
- No animations beyond hover states
- Contrast: dark text on white (primary), white text on emerald (inverse)

## Signature Detail

Green footer with white text + contact info creates strong brand anchor; premium shadow on service cards signals quality without decoration.
