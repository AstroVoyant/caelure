# Caelure UI v2.2 — scroll animations

Everything is tied to scroll position, so scrubbing up and down plays the motion forwards and backwards. Motion is slow and weighted, has no new dependencies, and respects reduced-motion preferences.

## Files added

- `src/caelure-ui-v2.css` — global ivory/bronze surface and depth styling, imported by `src/styles.css`.
- `src/components/maison/CardStack3D.tsx` and `card-stack-3d.css` — scroll-responsive member-card stack.
- `src/components/maison/CardStackStory.tsx` and `card-stack-story.css` — pinned House-theme story section.
- `src/components/maison/scroll-scrub.ts` and `scroll-scrub.css` — reusable scroll-position animation hook and utility classes.

## Landing integration

The landing page now calls `useScrollScrub()`, uses `data-scrub` with `sx-rise` on its reveal sections, applies `sx-stagger` to the feature grid, and places `CardStackStory` immediately after the hero.

The story accepts editable `steps`, an optional `logoSrc`, card number, and CTA. The scroll utilities can be applied to any element with `data-scrub` and one of: `sx-rise`, `sx-depth`, `sx-scale`, `sx-left`, `sx-right`, `sx-stagger`, `sx-parallax`, `sx-blur`, or `sx-leave`.

All motion is disabled or reduced when the visitor requests reduced motion. No API, auth, Supabase, or database code is changed.
