# Zain & Maryam — Digital Wedding Invitation

React + Tailwind CSS v4 + Framer Motion (+ Lenis for smooth scrolling).

```
npm install
npm run dev      # http://localhost:5173   (add ?open to skip the envelope while editing)
npm run build    # production build in /dist
```

* All wording / date / venue lives in `src/data/invitation.js`.
* Artwork is in `public/img` (envelope, gold seal, bouquet, paper, couple photo).
* `src/components/intro` – sealed envelope + opening sequence (particles, rays, flash).
* `src/components/sections` – hero, details card, photo, wedding card (countdown + calendar), venue, RSVP, closing.

Note: `package.json` overrides `rollup` with `@rollup/wasm-node` because this PC's Windows
Application Control policy blocks native `.node` files on the D: drive. On a normal machine you can delete the
`overrides` block.
