# BUILD A PREMIUM CINEMATIC CAR DEALERSHIP LANDING PAGE

We are building a modern, premium, cinematic automotive dealership
landing page using Codex and ChatGPT's built-in image generation.

Reference website: https://zetterblombil.se/

IMPORTANT:
- Use the reference website only to understand the business category.
- Do not copy its branding, logo, content, images, layout or data.
- Create an entirely original fictional car dealership.
- Use realistic sample data throughout the website.
- This is a demonstration website for a potential client.
- Make all branding, images and content easily replaceable later.
- Do not use Claude, Higgsfield, Midjourney or external paid AI APIs.

The goal is to create an impressive, high-end automotive website that
feels like an interactive luxury car commercial.

Design inspiration:
- Porsche cinematic storytelling
- Apple scroll-driven product animations
- Volvo Scandinavian minimalism
- Mercedes-Benz premium visual experience
- Awwwards-winning automotive websites

--------------------------------------------------
1. FICTIONAL BRAND IDENTITY
--------------------------------------------------

Brand name: NORDDRIVE
Tagline: Driven by Possibility.
Industry: Premium new and pre-owned car dealership
Location: Stockholm, Sweden
Website language: English
Currency: SEK

Create an original, minimalist automotive wordmark with a custom
geometric symbol.

### Carbon & Signal Red

Use Carbon (#0E0E10) for the main background, Bright White (#F2F2F2) for text, Signal Red (#FF4D4D) for primary actions, and Gunmetal (#1C1C20) for raised surfaces. Aim for a 60/25/10/5 visual balance across these roles. Use #111111 labels on Signal Red buttons and a deeper red (#A62731) for accent text on light surfaces.

### WCAG 2.2 Typography Guidelines

Use Manrope for headings and Inter for body text, vehicle specifications and controls. These are NORDDRIVE design choices. Use the following WCAG 2.2 Level A and AA criteria to review how people find, read and use that text.

#### Headings, labels and actions

- **Heading hierarchy.** Give each section a heading that describes its purpose. Mark the inventory as a section heading and each vehicle name as a subordinate heading so screen reader users can browse the collection by heading. [1.3.1 A](https://www.w3.org/TR/WCAG22/#info-and-relationships), [2.4.6 AA](https://www.w3.org/TR/WCAG22/#headings-and-labels)
- **Link purpose and accessible names.** Make a vehicle link's destination clear from its wording or its programmatically associated context. If the visible link reads "View details", an accessible name such as "View details for BMW M4 Competition" preserves the words a voice-control user sees. [2.4.4 A](https://www.w3.org/TR/WCAG22/#link-purpose-in-context), [2.5.3 A](https://www.w3.org/TR/WCAG22/#label-in-name)
- **Field labels and error messages.** Keep "Preferred test drive date" visible after a date is entered. If the form rejects a past date, identify the field and explain the correction in text, for example, "Preferred test drive date must be today or later." [3.3.1 A](https://www.w3.org/TR/WCAG22/#error-identification), [3.3.2 A](https://www.w3.org/TR/WCAG22/#labels-or-instructions), [3.3.3 AA](https://www.w3.org/TR/WCAG22/#error-suggestion)

#### Text over color and photography

- **Text contrast.** Use a minimum contrast ratio of 4.5:1 for ordinary text. The minimum is 3:1 for large text, starting at 18 pt regular or 14 pt bold. Measure button labels against their fill and hero text against the background immediately behind the letters at each crop. [1.4.3 AA](https://www.w3.org/TR/WCAG22/#contrast-minimum)
- **Meaning beyond color.** Underline links within body copy. Pair a selected filter's color change with a visible checkmark or text label so readers can identify the active filter without distinguishing red from gray. [1.4.1 A](https://www.w3.org/TR/WCAG22/#use-of-color)
- **Live text.** Set campaign headlines and vehicle prices in HTML so readers can resize and restyle them. Keep photography and lettering on separate layers. The NORDDRIVE wordmark may remain a graphic. [1.4.5 AA](https://www.w3.org/TR/WCAG22/#images-of-text)

#### Resizing, reflow and spacing

| Check | How to verify |
| --- | --- |
| **Text resizing** | Enlarge text to 200%. Open a vehicle detail dialog and complete the booking form. All information and actions must remain available, including the price, error messages and submit button. [1.4.4 AA](https://www.w3.org/TR/WCAG22/#resize-text) |
| **Reflow and reading order** | At a viewport width of 320 CSS pixels, read the inventory and booking form using vertical scrolling alone. When cards stack, each model name must remain associated with its own specifications, price and actions in reading order. [1.4.10 AA](https://www.w3.org/TR/WCAG22/#reflow), [1.3.2 A](https://www.w3.org/TR/WCAG22/#meaningful-sequence) |
| **User-defined text spacing** | Apply all four overrides together, leaving other styles intact. Set line height to 1.5 times the font size, space after paragraphs to 2em, letter spacing to 0.12em and word spacing to 0.16em. Verify that readers can still reach every label, value and action. These values test the layout's ability to accommodate a reader's settings. [1.4.12 AA](https://www.w3.org/TR/WCAG22/#text-spacing) |

Visual direction:

- Cinematic automotive photography
- Photorealistic vehicles
- Dark luxury studio environments
- Realistic metallic reflections
- Dramatic headlights
- Atmospheric lighting
- Minimal Scandinavian design
- Generous whitespace
- Premium microinteractions
- Smooth, satisfying animations
- Full-screen immersive storytelling
- Strong visual hierarchy

Avoid:

- Generic AI-generated website layouts
- Excessive gradients
- Excessive glassmorphism
- Unnecessary rounded containers
- Generic dashboard-style layouts
- Cartoon illustrations
- Random decorative elements
- Excessive floating elements
- Emoji icons
- Overcrowded sections
- Unnecessary text
- Basic template-style designs

Every section should feel intentionally art-directed.

--------------------------------------------------
2. LANDING PAGE STRUCTURE
--------------------------------------------------

SECTION 01 — CINEMATIC HERO

Create a full-screen 100vh cinematic automotive hero.

Background:
A photorealistic metallic graphite luxury sports car positioned
inside a dark automotive studio.

The vehicle should dominate the composition.

Initially, the vehicle is partially hidden in darkness with
subtle reflections revealing its silhouette.

Animation sequence:

1. The page opens in near darkness.
2. LED headlights smoothly illuminate.
3. Overhead studio lights reveal the vehicle.
4. The NORDDRIVE logo and navigation appear.
5. The main headline animates into view.
6. As the user scrolls, the camera moves toward the car.
7. The vehicle transitions into a three-quarter front view.
8. The typography smoothly fades away.
9. The vehicle continues into the next section.

Navigation:

- NORDDRIVE logo
- Explore Cars
- New Cars
- Pre-Owned
- Services
- About
- Contact
- Book a Test Drive button

Use a transparent navigation bar that transitions into a
minimal dark sticky navigation bar while scrolling.

Hero content:

Eyebrow:
PREMIUM AUTOMOTIVE EXPERIENCE

Main headline:
Drive Beyond
Ordinary.

Supporting text:
Discover exceptional cars for extraordinary journeys.

Primary CTA:
Explore Cars →

Secondary CTA:
Book a Test Drive

Bottom-left:
01 / 04

Bottom-center:
Animated scroll indicator

Bottom-right:
Minimal vehicle model and specification information.

The hero should look like a premium automotive campaign.
Keep the vehicle clearly visible and avoid covering important
vehicle details with typography.

--------------------------------------------------
SECTION 02 — THE AUTOMOTIVE REVEAL
--------------------------------------------------

Continue the same vehicle animation from the hero using a shared
sticky media stage.

The vehicle smoothly moves from a front-facing position into
a cinematic side profile.

The environment gradually transitions from a dark studio into
a bright, minimal architectural showroom.

Camera movement should reveal:

- Headlights
- Alloy wheels
- Aerodynamic body lines
- Metallic paint reflections
- Side profile
- Rear lighting

Headline:

Designed to
Move You.

Supporting text:

Precision in every detail.
Performance in every moment.

Display animated sample vehicle specifications:

- 0–100 km/h: 3.8 sec
- Power: 450 HP
- Top Speed: 280 km/h
- Drivetrain: AWD

Use these as fictional demonstration specifications only.

Animate specifications with smooth number counters.

Keep the section minimal and cinematic.

--------------------------------------------------
SECTION 03 — EXPLORE OUR COLLECTION
--------------------------------------------------

Transition into a clean, off-white inventory section.

Headline:

Find Your
Next Drive.

Supporting text:

A curated selection of exceptional vehicles.

Create a functional vehicle browsing interface.

Category filters:

- All Cars
- SUV
- Sedan
- Sports
- Electric
- Hybrid

Additional filters:

- Brand
- Price
- Year
- Fuel Type
- Transmission

Use realistic sample inventory.

Sample vehicles:

1. BMW M4 Competition
   Year: 2024
   Price: 949,000 SEK
   Mileage: 8,500 km
   Fuel: Petrol
   Transmission: Automatic

2. Mercedes-Benz GLC 300
   Year: 2024
   Price: 649,000 SEK
   Mileage: 12,000 km
   Fuel: Hybrid
   Transmission: Automatic

3. Audi Q8 e-tron
   Year: 2025
   Price: 789,000 SEK
   Mileage: 4,500 km
   Fuel: Electric
   Transmission: Automatic

4. Porsche Taycan
   Year: 2024
   Price: 1,149,000 SEK
   Mileage: 9,200 km
   Fuel: Electric
   Transmission: Automatic

5. Volvo XC90
   Year: 2025
   Price: 849,000 SEK
   Mileage: 3,800 km
   Fuel: Hybrid
   Transmission: Automatic

6. Tesla Model 3
   Year: 2025
   Price: 479,000 SEK
   Mileage: 6,000 km
   Fuel: Electric
   Transmission: Automatic

All vehicle listings and prices are fictional demonstration data.

Vehicle cards should include:

- Premium vehicle photography
- Brand and model
- Year
- Mileage
- Fuel type
- Transmission
- Price
- Favourite button
- View Details button
- Book Test Drive button

Interactions:

- Smooth image zoom on hover
- Subtle elevation
- Animated filtering
- Staggered entrance animations
- Working favourites
- Vehicle detail modal
- Responsive mobile layout

CTA:

View All Vehicles →

Keep all inventory in a separate reusable data file.

--------------------------------------------------
SECTION 04 — IMMERSIVE INTERIOR EXPERIENCE
--------------------------------------------------

Create a cinematic full-screen automotive interior experience.

The camera transitions from the vehicle exterior into the
driver's seat.

Reveal:

- Premium leather seats
- Steering wheel
- Digital dashboard
- Ambient lighting
- Metallic details
- Infotainment display
- Interior stitching

Use realistic lighting transitions and subtle camera movement.

Headline:

Take the
Driver's Seat.

Supporting text:

Some things are better experienced than explained.

CTA:

Book a Test Drive →

Create an immersive luxury experience with minimal interface
elements.

--------------------------------------------------
SECTION 05 — BROWSE BY LIFESTYLE
--------------------------------------------------

Create a premium full-width interactive vehicle category showcase.

Use large photographic panels with elegant hover transitions.

Categories:

01. Performance
Power without compromise.

02. Electric
The future is in motion.

03. Luxury
Comfort in every detail.

04. Adventure
Go beyond the familiar.

Each panel should expand smoothly when hovered or selected.

Use cinematic environmental photography:

- Sports car on a mountain road
- Electric vehicle in modern architecture
- Luxury sedan in an urban environment
- SUV in a Scandinavian forest

Include functional category navigation.

--------------------------------------------------
SECTION 06 — OUR SERVICES
--------------------------------------------------

Create a sophisticated editorial layout with large images,
minimal typography and elegant interactions.

Headline:

Beyond the Drive.

Services:

01. Buy a Car
Find a vehicle that fits your lifestyle.

02. Sell Your Car
Get a simple and transparent valuation.

03. Financing
Explore flexible ownership options.

04. Service & Maintenance
Keep your vehicle performing at its best.

05. Trade-In
Upgrade to your next vehicle effortlessly.

06. Test Drive
Experience your favourite car first-hand.

Use realistic workshop, showroom and customer photography.

Each service should include:

- Relevant image or minimal line icon
- Short description
- Learn More interaction
- Smooth hover animation

--------------------------------------------------
SECTION 07 — BRAND STORY
--------------------------------------------------

Create an emotional cinematic storytelling section using
a modern luxury dealership showroom.

Large typography:

Built Around
Your Journey.

Supporting text:

At NordDrive, we believe finding your next car should be as
exciting as driving it. From the first conversation to the
moment you take the keys, every detail matters.

Display animated fictional demonstration statistics:

- 15+ Years of Experience
- 2,500+ Happy Drivers
- 120+ Premium Vehicles
- 4.9/5 Customer Rating

Keep fictional statistics clearly identified as demo data
and easily replaceable.

Use subtle parallax and cinematic image reveals.

--------------------------------------------------
SECTION 08 — CUSTOMER EXPERIENCES
--------------------------------------------------

Headline:

Real Journeys.
Remarkable Experiences.

Create a minimal premium testimonial carousel.

Use three fictional sample testimonials with fictional names.

Include:

- Customer name
- Purchased vehicle
- Star rating
- Short review
- Previous and next controls

Use elegant typography and smooth horizontal transitions.

Clearly identify testimonials as illustrative demo content.
Do not copy real customer reviews.

--------------------------------------------------
SECTION 09 — CONTACT AND TEST DRIVE
--------------------------------------------------

Create a premium split-screen contact experience.

Left side:

A cinematic photograph of a modern automotive showroom.

Right side:

Headline:

Let's Get You
Behind the Wheel.

Form fields:

- Full Name
- Email Address
- Phone Number
- Preferred Vehicle
- Preferred Date
- Message

CTA:

Request a Test Drive →

Include:

- Form validation
- Loading state
- Demo success state
- Accessible error messages
- Responsive mobile layout

Use fictional dealership contact information.

Email: hello@norddrive.example

Do not send real emails or submit personal information to
external services.

--------------------------------------------------
SECTION 10 — FINAL CINEMATIC CTA AND FOOTER
--------------------------------------------------

Create a full-width cinematic scene of a luxury car driving
along a Scandinavian coastal road during golden hour.

Headline:

Your Next Journey
Starts Here.

CTA:

Explore Our Collection →

Footer:

- NORDDRIVE logo
- Explore Cars
- Services
- About Us
- Contact
- Opening Hours
- Social Media Icons
- Privacy Policy
- Cookie Settings
- Copyright
- Small demonstration website disclaimer

Create a minimal dark footer with strong typography and
subtle interactive details.

--------------------------------------------------
3. ANIMATION ARCHITECTURE
--------------------------------------------------

Use a shared sticky media stage with optimized, scroll-driven
WebP image sequences.

The experience should support smooth forward and reverse
playback.

Recommended technology stack:

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- GSAP
- GSAP ScrollTrigger
- Lenis smooth scrolling
- HTML5 Canvas
- WebP image sequences
- FFmpeg for media processing
- Lucide React icons

If the existing project already uses a suitable framework,
preserve it and adapt the implementation.

Build reusable animation components:

- StickyMediaStage
- ScrollSequence
- FrameLoader
- SmoothScroll
- TextReveal
- ImageReveal
- AnimatedCounter
- ParallaxImage
- VehicleCard
- VehicleModal
- Navigation
- SectionTransition

Animation requirements:

- Scroll-controlled frame playback
- Smooth forward and reverse scrubbing
- Progressive image loading
- Intelligent frame preloading
- Limited memory usage
- Responsive canvas sizing
- Smooth typography transitions
- Cinematic camera movements
- Natural easing
- Seamless background transitions
- Mobile-specific animation settings
- Static fallback images
- Reduced-motion accessibility

Target 60 FPS playback on supported devices.

Avoid unnecessary Three.js rendering.

Do not introduce heavy WebGL dependencies unless absolutely
necessary.

Do not hijack normal browser scrolling.

--------------------------------------------------
4. CHATGPT AI IMAGE GENERATION
--------------------------------------------------

Use ChatGPT's native image generation capability available
through Codex when supported.

Do not require:

- Claude
- Higgsfield
- Midjourney
- Runway
- External paid AI subscriptions
- External AI API keys

Generate original automotive visuals only when requested.

Visual requirements:

- Photorealistic automotive photography
- Accurate vehicle proportions
- Consistent vehicle appearance
- Consistent lighting
- Realistic reflections
- Professional automotive composition
- Realistic tyres and wheels
- Physically believable shadows
- Cinematic depth of field
- No embedded typography
- No watermarks
- No distorted manufacturer logos

Maintain visual consistency across approved assets.

Use approved vehicle reference images wherever possible.

If native video generation is unavailable, use high-quality
generated still images combined with GSAP, layered lighting
effects, controlled camera movements and parallax.

Use FFmpeg to extract optimized WebP sequences from approved
video footage when available.

Do not fake realistic vehicle rotations by stretching or
warping a single image.

Do not regenerate approved assets.

--------------------------------------------------
5. HERO IMAGE GENERATION PROMPT
--------------------------------------------------

When the hero image generation is requested, use the following
creative direction:

Ultra-photorealistic cinematic automotive advertising photography
of a metallic graphite grey BMW M4 Competition sports coupe,
aggressive three-quarter front view, positioned inside a vast
minimalist black luxury automotive photography studio, dramatic
white LED headlights, subtle atmospheric haze, controlled
overhead strip lighting, sophisticated metallic body reflections,
realistic polished dark concrete floor, deep cinematic shadows,
subtle warm orange rim lighting, premium German automotive
commercial aesthetic, low-angle professional automotive camera,
highly detailed alloy wheels, realistic tyres, accurate vehicle
proportions, sophisticated Scandinavian art direction, wide
cinematic 16:9 composition, vehicle positioned slightly toward
the right, generous negative space on the left for large website
typography, premium automotive campaign photography, extremely
realistic materials, sharp focus, no people, no text overlays,
no watermarks.

Create separate mobile compositions when required.

--------------------------------------------------
6. PROJECT STRUCTURE
--------------------------------------------------

Use a clean, scalable and reusable folder structure.

src/
  app/
    layout.tsx
    page.tsx
    globals.css

  components/
    layout/
    navigation/
    sections/
    animation/
    vehicles/
    forms/
    ui/

  hooks/
    useScrollSequence.ts
    useFrameLoader.ts
    useReducedMotion.ts

  lib/
    animation.ts
    constants.ts
    utilities.ts

  data/
    vehicles.ts
    services.ts
    testimonials.ts
    navigation.ts
    brand.ts

  types/
    vehicle.ts
    animation.ts

public/
  images/
    hero/
    vehicles/
    interiors/
    services/
    showroom/
    lifestyle/

  sequences/
    hero/
    exterior/
    interior/

  logos/
  fonts/

scripts/
  optimize-media.mjs

AGENTS.md
PROGRESS.md

Adapt the structure to the existing repository if necessary.

Store brand configuration, sample inventory and website content
separately so the fictional brand can easily be replaced with
the client's real branding later.

--------------------------------------------------
7. PERFORMANCE AND RESPONSIVENESS
--------------------------------------------------

- Fully responsive desktop, tablet and mobile layouts.
- Support screens from 320px to ultrawide displays.
- Optimize all images using WebP or AVIF.
- Prioritize the first visible hero image.
- Lazy-load below-the-fold assets.
- Never load all animation frames upfront.
- Prevent layout shifts.
- Use responsive image sizes.
- Support touch interactions.
- Support keyboard navigation.
- Respect prefers-reduced-motion.
- Maintain accessible color contrast.
- Use semantic HTML.
- Implement SEO-friendly page structure.
- Prevent horizontal overflow.
- Optimize memory usage.

Target Lighthouse scores:

Performance: 90+
Accessibility: 95+
Best Practices: 95+
SEO: 95+

--------------------------------------------------
8. DEVELOPMENT AND TOKEN-EFFICIENCY RULES
--------------------------------------------------

- Save these project instructions in AGENTS.md.
- Maintain a short PROGRESS.md.
- Inspect the existing repository before making changes.
- Work on one section at a time.
- Do not implement upcoming sections unless requested.
- Reuse existing components, assets and utilities.
- Inspect only files relevant to the current task.
- Make targeted edits instead of rewriting entire files.
- Do not read generated media unnecessarily.
- Do not inspect dependency folders unnecessarily.
- Avoid reading lockfiles unnecessarily.
- Do not regenerate approved assets.
- Avoid unnecessary MCP calls and repeated tool calls.
- Do not install unnecessary dependencies.
- Use ChatGPT's native image generation when available.
- Keep explanations and completion summaries concise.
- Do not output complete source files in chat.
- Edit files directly in the workspace.
- Test affected functionality before completing each task.
- Run type checking, linting and build verification as applicable.
- Visually verify desktop and mobile layouts.
- Fix errors before completing each development phase.
- Do not deploy the website unless explicitly requested.
- Do not modify unrelated projects or files.

PROGRESS.md should contain:

- Completed sections
- Approved assets
- Pending tasks
- Important technical decisions
- Known issues
- Next development step

--------------------------------------------------
9. INITIAL TASK — PHASE 1 ONLY
--------------------------------------------------

For now, initialize the project and establish the shared
development and animation architecture.

Complete only the following:

1. Inspect the existing project.
2. Identify the current technology stack.
3. Save these instructions in AGENTS.md.
4. Create PROGRESS.md.
5. Initialize the project if necessary.
6. Establish the folder structure.
7. Configure the fictional NORDDRIVE brand design system.
8. Set up typography and color variables.
9. Configure GSAP and ScrollTrigger.
10. Configure smooth scrolling.
11. Build the reusable sticky media stage.
12. Build the optimized scroll-driven image sequence engine.
13. Set up reusable animation utilities.
14. Establish the sample data architecture.
15. Configure the media optimization workflow.
16. Test the project and confirm it runs successfully.

IMPORTANT:

Do not generate images yet.
Do not generate videos yet.
Do not implement the hero section yet.
Do not implement all landing page sections.
Do not copy any content from the reference website.
Do not use the reference dealership's branding or business data.

Complete Phase 1 only.

After completion, provide a concise summary of the work
completed, update PROGRESS.md and wait for my next instruction.