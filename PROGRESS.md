# NORDDRIVE · Landing page

- Sections 01–10 are present in the standalone app. The sticky hero links to inventory, services, about and contact. Two new and six pre-owned sample vehicles support filtering, saved cars, detail dialogs and booking selection.
- Built-in ImageGen photography is stored as optimized WebP in public/images. See PROMPTS.md and hero/PROMPT.md. The reveal uses a separate side-profile still and counters, without continuous vehicle rotation. The interior and showroom use scroll parallax.
- Demo requests validate locally and never leave the browser. Only favourite vehicle IDs persist. Reviews, prices and figures are illustrative. No live social accounts configured.
- Production build, lint and TypeScript passed. Chrome checks at 320, 390 and 1440px covered mobile navigation, saving a vehicle, detail selection, validation, test drive success, services and reviews. Fixed duplicate React keys when switching inventories.
- Run npm run dev on port 3010 for development after stopping the preview. Next review the demo content, photography and real contact destinations before deployment. No deployment performed.

## Navigation and controls
- Updated field typography, spacing, focus rings and select menus. Browsers without base-select support keep their native option list.
- Section links highlight on scroll. Inventory navigation waits for layout and animation measurements before scrolling. Verified all header destinations with smooth motion on desktop, mobile navigation between contact and inventory, and keyboard fuel selection in Chrome. Build, lint and type checks passed.

## Merqora product copy
- NORDDRIVE is the fictional buyer demo. The English landing page now explains Merqora, inventory sync, chat bookings, lead routing and dealer analytics. Sample chat and FAQs replace placeholder metrics and testimonials.
- Try Sandbox opens the public sandbox. Dealer login keeps the protected overview link. No actual account data is embedded. The local form remains illustrative.
- Verified the public lead-to-calendar flow, responsive hero at 320, 390 and 1440px, six feature destinations, FAQ controls, production build, lint and types. Demo metadata still disables indexing until approved for launch.

- Applied the Carbon & Signal Red palette and added criterion-linked typography guidance and search keywords to AGENTS.md.
- Redesigned the inventory cards with Carbon surfaces, labeled specifications, and Signal Red booking actions.
- Updated inventory cards with compact white surfaces, high-contrast specifications and smaller booking controls.
- Made the detail photo edge-to-edge and tightened the specification panel and booking button.
- Removed the showroom caption from vehicle details and reduced the booking button height to 34px beneath the price.
- Aligned the detail booking button to the right of the price with responsive wrapping.
- Reduced header and shared CTA sizes and made mobile hero actions fit their labels.
