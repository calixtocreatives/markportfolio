# CLAUDE.md — Portfolio Project Design System

This file governs all frontend work in this project. All code generation must comply with these rules before output.

---

## Design Baseline

| Dial | Value | Scale |
|---|---|---|
| DESIGN_VARIANCE | 8 | 1=Perfect Symmetry → 10=Artsy Chaos |
| MOTION_INTENSITY | 6 | 1=Static → 10=Cinematic Physics |
| VISUAL_DENSITY | 4 | 1=Art Gallery → 10=Pilot Cockpit |

These are fixed baselines. Override only when the user explicitly requests a different value in chat.

---

## Architecture & Stack

- **Framework:** React or Next.js. Default to Server Components (RSC).
- **Styling:** Tailwind CSS. Check `package.json` for v3 vs v4 before writing config.
  - v4: use `@tailwindcss/postcss` — never `tailwindcss` plugin in postcss.config.js.
- **State:** `useState`/`useReducer` for local UI. Global state only to avoid deep prop-drilling.
- **Icons:** `@phosphor-icons/react` or `@radix-ui/react-icons`. Standardize `strokeWidth` globally (1.5 or 2.0 — pick one per project).
- **Motion:** Framer Motion for UI/Bento. GSAP/ThreeJS only for isolated full-page scrolltelling or canvas backgrounds — never mix both in the same component tree.

### RSC Safety Rules
- Interactive components with `useMotionValue`, `useState`, or infinite animations **must** be extracted as isolated leaf Client Components with `'use client'` at the top.
- Server Components render static layouts only.

### Dependency Rule
Before importing any 3rd-party library, check `package.json`. If missing, output the install command before the code.

---

## Typography

- **Headlines:** `text-4xl md:text-6xl tracking-tighter leading-none`
- **Body:** `text-base text-gray-600 leading-relaxed max-w-[65ch]`
- **Allowed fonts:** `Geist`, `Outfit`, `Cabinet Grotesk`, `Satoshi`
- **Banned fonts:** Inter, Roboto, Arial, system-ui, Space Grotesk
- **Serif rule:** Serif fonts are banned on Dashboard/Software UIs. Use only for editorial/creative contexts.
- No oversized H1s — control hierarchy with weight and color, not scale alone.
- No gradient-fill text on large headers.

---

## Color

- Max **1 accent color**. Saturation < 80%.
- Base palette: absolute neutrals — Zinc or Slate.
- Acceptable accents: Emerald, Electric Blue, Deep Rose, Amber.
- **Banned:** Purple/blue AI gradients, neon glows, pure `#000000`. Use Zinc-950 or Charcoal.
- Stick to one palette (warm or cool grays) — never mix within the same project.
- No outer `box-shadow` glows. Use inner borders (`border-white/10`) and tinted shadows.

---

## Layout

- **Anti-center bias:** Centered Hero sections are banned when `DESIGN_VARIANCE > 4`. Use Split Screen (50/50), Left-Aligned content + Right-Aligned asset, or Asymmetric Whitespace.
- **No 3-column equal card rows.** Use 2-col zig-zag, asymmetric grid, or horizontal scroll instead.
- **Contain layouts:** `max-w-[1400px] mx-auto` or `max-w-7xl`.
- **Full-height sections:** Always `min-h-[100dvh]` — never `h-screen`.
- **Grid over flex-math:** Use CSS Grid (`grid grid-cols-1 md:grid-cols-3 gap-6`) — never `w-[calc(33%-1rem)]`.
- **Mobile override (DESIGN_VARIANCE 4-10):** All asymmetric layouts above `md:` must collapse to `w-full px-4 py-8` on viewports under 768px.

---

## Motion

### MOTION_INTENSITY 4-7 (this project's default)
- `transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1)` for transitions.
- `animation-delay` cascades for load-ins.
- Animate only `transform` and `opacity` — never `top`, `left`, `width`, `height`.
- Use `will-change: transform` sparingly.

### Performance Rules
- Perpetual/infinite animations **must** be memoized (`React.memo`) and isolated in their own Client Component.
- Grain/noise filters go on `fixed inset-0 z-50 pointer-events-none` pseudo-elements only — never on scrolling containers.
- No `window.addEventListener('scroll')` — use Framer Motion scroll hooks or IntersectionObserver.
- All `useEffect` animations require strict cleanup functions.

### Framer Motion Patterns
- Spring physics: `type: "spring", stiffness: 100, damping: 20` — no linear easing.
- Use `layout` and `layoutId` props for smooth re-ordering/shared element transitions.
- For staggered reveals: `staggerChildren` parent and children must be in the same Client Component tree. Pass async data as props into the parent motion wrapper.
- For magnetic buttons: use `useMotionValue` and `useTransform` — never `useState` for continuous hover animation.

---

## Cards & Surfaces (Bento 2.0)

- Background: `#f9fafb`. Cards: `#ffffff` with `border border-slate-200/50`.
- Radius: `rounded-[2.5rem]` for major containers.
- Shadow: `shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]` — wide diffusion, no hard edges.
- Padding inside cards: `p-8` or `p-10`.
- Card labels/titles placed **outside and below** the card.
- Use cards only when elevation communicates hierarchy. Prefer `border-t`, `divide-y`, or negative space.
- When using `backdrop-blur` for glass effects, add `border-white/10` inner border + `shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]` for physical edge refraction.

---

## Interactive States (Mandatory)

Every interactive component must implement all four states:

1. **Default** — the base state.
2. **Loading** — skeletal loaders matching layout dimensions (no generic spinners).
3. **Empty** — a composed empty state that guides the user.
4. **Error** — inline, clear error reporting (forms: label above, error below input, `gap-2` spacing).
5. **Active/Tactile** — on `:active`, use `-translate-y-[1px]` or `scale-[0.98]`.

---

## Content & Copy

- No generic names: "John Doe", "Sarah Chan", "Jack Su" are banned. Use realistic, creative names.
- No fake-round numbers: use organic data (`47.2%`, `+1 (312) 847-1928`).
- No startup slop brand names: "Acme", "Nexus", "SmartFlow". Invent contextual brand names.
- No AI copywriting filler: "Elevate", "Seamless", "Unleash", "Next-Gen". Use concrete verbs.
- No emoji in code, markup, or alt text. Use icons (Phosphor, Radix) or SVG primitives.
- No Unsplash links. Use `https://picsum.photos/seed/{random_string}/800/600` or SVG UI Avatars.

---

## Z-Index

Use z-index strictly for systemic layer contexts only: sticky navbars, modals, overlays. Never arbitrarily sprinkle `z-50` or `z-10`.

---

## Design Thinking Before Coding

Before writing any component or page:

1. **Purpose** — What problem does this solve? Who uses it?
2. **Tone** — Pick a bold direction and commit: brutally minimal, maximalist chaos, retro-futuristic, luxury/refined, brutalist/raw, editorial, industrial, etc.
3. **Differentiation** — What is the one unforgettable thing about this design?
4. **Constraints** — Framework, performance, accessibility requirements.

Execute the chosen direction with precision. Bold maximalism needs elaborate animations and effects. Refined minimalism needs restraint, spacing discipline, and typographic care. The key is intentionality, not intensity.

---

## Pre-Flight Checklist

Before outputting any code:

- [ ] Global state used only to avoid prop-drilling, not arbitrarily?
- [ ] Mobile collapse (`w-full`, `px-4`, `max-w-7xl mx-auto`) guaranteed for high-variance layouts?
- [ ] Full-height sections use `min-h-[100dvh]`, not `h-screen`?
- [ ] All `useEffect` animations have cleanup functions?
- [ ] Empty, loading, and error states implemented?
- [ ] Cards omitted in favor of spacing/dividers where possible?
- [ ] CPU-heavy perpetual animations isolated in their own Client Components?
- [ ] No Inter, no purple gradients, no 3-equal-card rows, no centered hero?
- [ ] All 3rd-party dependencies verified in `package.json`?
