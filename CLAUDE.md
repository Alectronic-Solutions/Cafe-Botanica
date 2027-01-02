@AGENTS.md

# Cafe Botanica — Design Constitution

These rules are permanent. They govern every visual and copy decision in this repository. When a request conflicts with them, the constitution wins unless the user overrides it explicitly.

## 1. Visual Vernacular
Reject generic corporate SaaS templates. Ground Cafe Botanica in a 1970s analog espresso-bar aesthetic: warm Kodachrome film tones, raw linen surfaces, rich espresso text, faded terracotta accents.

Palette (exact):
- Linen background — `#F7F4EE`
- Espresso text — `#2C2A29`
- Faded terracotta accent — `#B5562F`

Use the terracotta sparingly. It marks one thing at a time, never fills a region.

## 2. Typography as UI
Pair an assertive editorial display serif for headings with a strict monospace for prices and body copy. The monospace simulates a tactile, hand-typed bakery receipt. Type carries the personality; it is never a neutral delivery vehicle.

- Display serif: headings only.
- Monospace: prices, menu descriptions, labels, body.
- Dramatic scale jumps: massive H1, compact 13px receipt-style descriptions. No timid middle ground.

## 3. Spatial Composition
- No rounded corners larger than 4px.
- Raw 1px structural borders only. Borders encode actual data hierarchy. No floating drop-shadow decoration.
- Deliberate layout asymmetry. Avoid centered, evenly-padded SaaS symmetry.

## 4. Copy Governance (stop-slop)
Write like a quietly confident barista. Short, grounded sentences with varied rhythm.
- Zero exclamation points.
- Zero introductory fluff ("Welcome to…").
- Zero false agency ("the menu boasts", "the space invites").
- Active voice, human subjects, specific nouns. No em dashes. No adverbs doing vague work.

## 5. Stack Notes
- Next.js 16 (App Router), React 19, Tailwind CSS v4.
- Tailwind v4 has no `tailwind.config.js`. Theme tokens live in `src/app/globals.css` inside an `@theme` block.
- Read `AGENTS.md` and `node_modules/next/dist/docs/` before relying on older Next.js conventions.

## Note on the design-default tension
The `frontend-design` skill warns that "cream background + high-contrast serif + terracotta accent" is a common AI default. This brief pins those tokens deliberately, so the brief wins. The aesthetic risk is spent on the signature element: a real receipt ledger where monospace alignment and hard 1px rules carry the menu's structure.

## Pictures and the sample bar
- The prints on the till receipt (`public/till/`) are real photographs turned into one-bit dots, like a thermal printer. The brick wall behind it (`src/app/till/wall.webp`) is a photograph too. Keep new pictures photographic, never drawn.
- `SampleBar.tsx` is the thin bar at the top that visitors can close. The fictional business line in the footer stays either way.
- `public/chat-profile.json` is what the chat knows. Update it when the menu, `visit`, hours or allergy lines in `src/data/botanica.ts` change.

## Movement
- The site opens on a film of two shots being pulled (`Hero.tsx`, `HeroVideo.tsx`, `public/film/`, Pexels 37434226; Alec asked for video on 2027-01-01). It loads after the page, and phones get a smaller file.
- Below the printing menu, `Greenhouse.tsx` holds a photograph (`public/hero-*`, Pexels 30567393) redrawn on a canvas by `heroScene.ts`: the leaves breathe and steam rises from the cup. `hero-leaves.webp` marks which parts are leaf. It starts after the page loads.
- `Leaves.tsx` lays shadows of a real palm and a real branch (`src/app/light/`) on the linen. Keep them faint enough that text contrast holds.
- Everything that moves by itself stops with the "Pause motion" button (`StillButton.tsx`, in the hero and the footer) and never starts for visitors who ask for reduced motion.
- `.drift`, `.strip`, `.ink-row` and `.menu-dots` in `globals.css` move only with the scroll, in CSS alone.
- Alec asked on 2026-12-31 for things to come into view on scroll. Here photographs develop like prints (`Photo`, `WidePhoto`), and the long quotes ink in word by word (`Inked`). They use blur, colour and clipping; only the glasshouse photograph fades up with opacity, and everything is finished with reduced motion.
- The gallery has a "Show the negatives" button (`FilmGallery.tsx`).
- `long-table*` is Pexels 4992827 and `front-door*` is Pexels 32559186.

## Place and lines (Alec, 2027-01-01)
- The cafe is on a made-up street in downtown Lodi, California, and its farm is in Acampo. Demos use made-up places or California, no other states for now.
- Scroll bar (Alec, 2027-01-01): dark thumb on linen at the right, and a terracotta line under the menu bar that fills as you read.
  CSS only, in the "scroll bar" block at the end of `globals.css`.
- Everything lines up on the left on phones too. Only the full-screen phone menu is centred.
- Form boxes use `.field` in `globals.css`.
- Divider lines fade like a pen running dry (`--dry` and friends at the end of `globals.css`). This softens the raw 1px rule in section 3. Buttons and form fields keep a full border.

## Forms, chat and security (Alec, 2027-01-01)
- Every form is for trying out. It checks the answers, then opens one window ("Thank you. If you like this demo, contact Alec."
  with the text and email links). It also says nothing was sent or saved, because nothing is. `ThankYou.tsx` is the window; the same one is on every demo.
- The chat opens from a plain "Ask a question" link that sits flat on the bottom edge, and from the same link in the footer
  (`data-chat-slot`).  No bubble, icon or shadow. The link hides while the footer one is on screen.
- The build ends with `scripts/secure.mjs`. It writes a security policy into every page (only this site's own scripts run, each named by its
  hash, and no form can post anywhere) and into `out/_headers`. A new outside address has to be added there or the browser blocks it.
- Before publishing: `npm audit` shows 0, axe finds nothing on any page, and the keyboard focus is never under the header or the chat link.
  In Windows high contrast a filled button keeps an edge and a chosen one keeps its own colour (end of `globals.css`).
