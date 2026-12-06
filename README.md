# KHUSM

Phase 6: About us. An oversized heading and concise company introduction follow the dark hero on a muted sage surface. Phase 7 and later website sections remain deferred.

## Local development

Requires Node.js 20.9 or newer and npm. Initial setup used Node.js 22.19.0.

```sh
npm ci
npm run dev
```

Open http://localhost:3000 to review the homepage hero.
Open http://localhost:3000/design-system to review the preserved dark/light design-system preview.
Open http://localhost:3000/motion to review the animation components.

### If animations appear disabled

The default is **Full motion**: the hero, menu, and smooth scrolling start automatically, including when the browser reports reduced motion. Visitors can explicitly choose **Reduced motion** or **Use system setting** in the footer. Those saved choices are respected on subsequent visits.

If animations were explicitly disabled, use **Enable motion** in the header notice or select **Full motion** under **Animations** in the footer. The choice is saved in localStorage under `khusm-motion-preference`. **Reduced motion** explicitly disables effects; **Use system setting** follows the browser preference, including live changes. If storage is unavailable, the choice lasts for the current session.

`MotionPreferenceProvider` is the single source for the effective motion setting. Hero, reusable GSAP components, menu, CSS transitions, and Lenis all follow it. Lenis's independent system check is disabled because the provider already applies the system preference or the user's explicit override. This prevents Full motion from enabling GSAP while leaving scrolling disabled. Preference changes clean up and recreate animations through their existing lifecycle hooks.

To verify the default, clear `khusm-motion-preference`, emulate reduced motion in browser developer tools, and reload. Confirm the hero entrance and smooth scrolling start without clicking Enable motion. Choose Use system setting or Reduced motion and reload to verify that explicit choices remain respected. Redeploy after updating the code to apply this change on Vercel.

```sh
npm run lint
npm run build
npm start
```

Stop the development server before testing the production server on the same port.

## Foundation

- Next.js App Router with JavaScript and React Server Components by default.
- Tailwind CSS and ESLint using the generated Next.js configuration.
- `@/*` resolves to `src/*` through `jsconfig.json`.
- Geist Sans and Geist Mono use `next/font` for optimized, self-hosted font output. A first build requires access to Google Fonts to download font files.
- Global styles live in `src/styles/globals.css`, centralized tokens in `src/styles/tokens.css`, and reusable component styles in `src/styles/ui.css`.

## Installed libraries

- `gsap`: timelines, ScrollTrigger, and SplitText (plugins are included in the package).
- `@gsap/react`: React animation lifecycle and cleanup through `useGSAP`.
- `lenis`: smooth wheel, touch inertia, and anchor scrolling synchronized with GSAP.
- `lucide-react`: interface icons.

No new runtime dependencies were added in Phase 3. The animation components and smooth-scroll provider are Client Components; pages, layouts, and static UI remain Server Components.

## Structure

```text
src/
  app/                    Routes, root layout, and metadata
  components/
    layout/               Shared navbar, mobile menu, and footer
    sections/             Future website sections
    animations/           Reusable GSAP animation components
    providers/            Smooth-scroll lifecycle
    ui/                   Reusable design-system UI
  hooks/                  Responsive motion lifecycle
  lib/                    GSAP registration, utilities, and animation configuration
  constants/              Centralized navigation and contact placeholder
  styles/                 Global CSS and foundation variables
public/
  images/
  videos/
  fonts/
  icons/
```

Empty directories contain `.gitkeep` files so they can be retained in version control. There is no `types` directory because this project uses JavaScript.

## Scope

Phase 6 stops at the About section and its navigation integration. Phase 7 (Services) and subsequent website sections require separate approval to begin.

## Design system usage

- `Section` contains a `Container`. Use sequential zero-based `index` values for dark/light/dark/light sections, beginning with dark. An explicit `theme="light"` or `theme="dark"` overrides the sequence. Pass an `aria-labelledby` matching the section heading ID.
- `Container` supports `size="wide"` (90rem) and `size="narrow"` (52rem), plus semantic `as` tags.
- `SectionHeading` supports `as`, `eyebrow`, `description`, and heading `id`. Keep one h1 per page and use h2 for section headings.
- `Button` supports primary/secondary/ghost variants, sm/md/lg sizes, native button props, and `href` for Next.js links. Disabled links render a noninteractive span; native buttons default to `type="button"`.
- `IconButton` requires a descriptive `label` and accepts the same variants and sizes. Its icon is hidden from assistive technology.
- `AnimatedLink` uses a CSS underline on hover and focus. Reduced-motion preferences suppress transitions. It does not initialize GSAP.
- `Logo` uses the provided `Khusm-logo.png` on light surfaces and `logo-white.png` on dark surfaces. Pass the matching `theme`. CSS compensates for the white file's transparent padding; source files remain untouched.
- Components are Server Components by default. Render them from a Client Component when adding event handlers in future phases.

### Brand and accessibility

`#27ACA2` (teal) and `#232323` (charcoal) were sampled from the supplied standard logo. `#FCFCFC` matches the near-white wordmark. The white logo includes tonal variations. Supporting neutrals are provisional derived design values, not additional official brand colors.

Use charcoal text on teal buttons. White text on the original teal is unsuitable for small text. `#08776F` is the accessible darkened teal for light-surface labels and focus outlines. Dark-surface labels use the original teal. Muted text and border tokens switch with each section theme.

### Scale, layout, and motion

Tokens include fluid display/heading/subheading/body type, a 4px-based spacing scale, responsive gutters and section padding, and 640/768/1024/1280px Tailwind breakpoints. `.layout-grid` switches from 4 to 8 to 12 columns at 768px and 1024px. Use Tailwind span utilities within it.

CSS transitions share 180/300/800ms durations and a standard easing curve. `src/lib/animation-config.js` exposes matching durations in seconds, GSAP ease names, media queries, and trigger defaults. Focus-visible outlines, 44px minimum small controls, disabled states, touch behavior, and reduced-motion overrides are included.

### Manual review

Check `/design-system` at 375px, 768px, and 1440px widths. Verify dark/light alternation, both logos, wrapping controls, and readable text. Tab through links to inspect focus outlines, confirm disabled examples are skipped, and activate anchor links. Enable reduced motion in browser/OS settings to confirm underline transitions are suppressed.

## Animation infrastructure

`src/lib/gsap.js` registers ScrollTrigger, SplitText, and `useGSAP` once. `useMotion` uses scoped `useGSAP` and `gsap.matchMedia` to restore animations, triggers, split markup, and custom listeners on unmount, preference changes, and responsive breakpoints. It never sets global GSAP animation defaults.

`SmoothScrollProvider` wraps root-layout children without changing server rendering. Lenis uses `autoRaf: false`; only GSAP's ticker calls `lenis.raf(seconds * 1000)`. Lenis scroll events update ScrollTrigger. Cleanup removes both subscriptions and destroys Lenis. Wheel and touch inertia use interpolation; reduced motion restores native scrolling. Same-page anchors scroll through Lenis over 1.25 seconds with URL history and destination focus preserved. Skip links, modifier clicks, downloads, external links, and cross-route links keep their normal behavior. Native dialog close events complete before menu anchors begin scrolling. Nested scroll areas remain usable. The provider temporarily disables GSAP lag smoothing and restores its documented default on teardown.

| Component | Usage and options |
| --- | --- |
| `TextReveal` | Plain text with `split="lines"` (default), `"words"`, or `"chars"`. `mask` defaults true. Use `trigger="entrance"` for immediate entrance or the default scroll trigger. `scrub={0.5}` links progress to scrolling. Supports `as`, duration, delay, stagger, and native attributes. |
| `CharacterReveal` | TextReveal preset using characters and a shorter stagger. |
| `ScrollReveal` | Wrapper with `variant="slide"`, `"fade"`, or `"clip"` (clipping and scale). Supports distance, duration, delay, and optional scrub. |
| `StaggerReveal` | Animates direct child elements in order. Supports `as`, stagger, and duration. |
| `Parallax` | Clipped wrapper with scroll-linked vertical translation. Supports distance (pixels) and scale. Travel reduces on small screens. For images, provide sufficient overscan via scale and reserve image dimensions. |
| `MagneticButton` | All Button props plus strength and maxDistance. Active only for desktop fine pointers without reduced motion. Keyboard focus returns the control to its original position. |
| `AnimatedCounter` | Numeric value, optional from, decimals, prefix, suffix, and duration. Uses deterministic en-US formatting. Assistive technology receives the final value once, without live count announcements. |
| `Marquee` | Plain-string items, speed in pixels/second, and an accessible label. Duplicate visual groups loop without a seam. ResizeObserver recalculates travel after resize/font changes. A toggle pauses/resumes motion; offscreen or background-tab loops pause automatically. Reduced motion displays one wrapping list. |

All components render readable final content in server HTML. There is no CSS-hidden entrance state. Reduced-motion preference changes are handled while the page is open. SplitText uses autoSplit/onSplit for responsive line wrapping and automatic ARIA labeling; keep links and rich interactive markup outside split text. Marquee items must not contain interactive elements. No permanent will-change declarations or extra requestAnimationFrame loops are used.

### Animation examples

```jsx
import TextReveal from "@/components/animations/TextReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";
import MagneticButton from "@/components/animations/MagneticButton";

<TextReveal as="h2" split="words">A deliberate reveal.</TextReveal>
<ScrollReveal variant="fade"><p>Supporting content.</p></ScrollReveal>
<MagneticButton href="#details">Explore details</MagneticButton>
```

### Motion review

Run the development server and visit `/motion`. Scroll through each example; resize from desktop to mobile to check re-splitting and overflow. Pause/resume the marquee, navigate to the design system and back, and enable reduced motion while the page is open. Verify touch scrolling, keyboard access to every control, and readable content with JavaScript disabled. Demo counters and process words are explicitly illustrative, not business claims.

## Global layout

The root layout includes one global skip link, `Navbar`, a focusable content target, and the server-rendered `Footer`, all inside the existing smooth-scroll provider. Page components retain their own semantic main landmarks. Page-specific duplicate skip links were removed; preview content remains in place.

`src/constants/navigation.js` is the shared source for desktop, mobile, fallback, and footer links. Current entries lead to the homepage, About anchor, design-system preview, and motion route. Update this list as real website sections are implemented. No links to unfinished sections or invented contact/social accounts are included. The contact CTA leads to the footer's clearly marked placeholder.

The sticky header uses the white wordmark on dark at the top of the page and switches to the charcoal wordmark on a light surface after 32px of scrolling. Height remains stable to avoid layout shifts. GSAP handles its entrance; navigation underlines respond to hover, keyboard focus, and the current route. `useScrolled` subscribes to passive scroll events and only re-renders when the threshold changes. Scroll padding keeps anchors clear of the header.

Below 1024px, a native modal dialog provides the mobile menu. It includes an accessible name, an explicit close button, Escape handling, Tab/Shift+Tab wrapping, and native focus restoration. GSAP reveals the entire panel with a 750ms clipping animation and staggered link movement, then closes it over 450ms. Reduced motion bypasses transitions, including when the preference changes while the menu is open. Navigation, browser-history route changes, and switching to desktop dismiss the menu. Tall menus scroll internally on short screens.

The smooth-scroll provider exposes a reference-counted lock through `useScrollLock`. Each lock pauses Lenis and applies a native root overflow lock; releasing the final lock resumes scrolling. Provider recreation after a motion preference change honors existing locks. The mobile menu releases its lock on close, navigation, and unmount. A native details/summary navigation fallback is available before hydration and when JavaScript is disabled.

The footer contains the supplied logo, shared navigation, a contact-details placeholder, copyright, and a back-to-content link. The large closing CTA and detailed contact section remain Phase 11 work.

### Layout review

Visit `/` and `/motion`. At desktop width, verify the dark header at the top, light header after scrolling, active links, contact anchor, and footer. At mobile width, open the menu and test Tab, Shift+Tab, Escape, close, and route navigation. Confirm the background stays locked while the menu is open and resumes afterward. Resize an open menu to desktop and check visible focus returns to the home logo. Test a short landscape viewport, reduced motion, and JavaScript-disabled navigation.

## Homepage hero

`src/components/sections/Hero.js` renders the provided `Hero khusm try.png` character and `Teal Arc on Dark Gradient.png` background with Next.js Image. Both assets are decorative and have empty alt text; all meaningful content is real HTML. Original image files remain unchanged. Reserved image areas and responsive sizes prevent layout shifts; both first-screen assets are preloaded.

Copy and action targets live in `src/constants/home.js`. The reference-inspired concept uses an oversized split Think / beyond. headline, a taller centered portrait layered in front, staggered side copy, and a softly fading lower edge. The background extends behind the transparent homepage header; a subtle static grain adds texture. Tablet and mobile flow the character and copy vertically. The hero has a full-viewport minimum and expands naturally on smaller screens.

`HeroMotion` owns one coordinated GSAP entrance timeline for navigation, masked character headline, strapline, supporting text, actions, background, character, and scroll indicator. The navbar skips its independent entrance on the homepage. SplitText splits the two visual headline parts separately, preserving the split layout; the h1 has one stable accessible label. Responsive re-splitting only rebuilds its text tween. Parallax uses a separate nested character wrapper to avoid conflicting transforms. Layout centering uses positioning rather than a transform, so animation cleanup cannot carry a desktop offset into mobile layouts.

The hero's primary action leads to the existing footer contact placeholder. Its secondary action and scroll indicator lead to the light About section. Services, Portfolio, and subsequent sections remain deferred.

### Hero review

Open `/` at 375px, 768px, and 1440px widths. Check centered art, readable text, both actions, image loading, and scroll-driven parallax. Resize repeatedly and navigate away/back to verify the character and controls remain visible. Open/close the mobile menu to inspect the full panel reveal. Wheel-scroll and activate a contact link to verify progressive movement rather than a jump. Test contact navigation from the open menu, touch gestures, keyboard skip links, reduced motion, and JavaScript-disabled rendering.

### Previous hero checkpoint

The complete clean site before this concept is preserved in the local Git tag `checkpoint/hero-before-reference-2026-12-06` (commit `136ecde`). To restore only the previous hero while preserving unrelated later work:

```sh
git restore --source=checkpoint/hero-before-reference-2026-12-06 -- src/components/sections/Hero.js src/components/animations/HeroMotion.js src/constants/home.js src/styles/hero.css
```

The checkpoint has not been pushed to a remote. The About section and other global components were not changed for this concept.

## About section

`src/components/sections/About.js` contains an oversized About us heading and two short introductory paragraphs, with copy centralized in `src/constants/about.js`. The section uses the mist/sage token (`#e1e8e3`) instead of bright white. The prior image, mission/vision blocks, and decorative details were removed in response to the revised direction.

`AboutMotion` handles a masked heading reveal and subtle staggered copy entrance through the shared motion preference and cleanup hook. No image/parallax animation remains in this section. Static content stays visible when motion or JavaScript is disabled.

The About navigation and hero Explore KHUSM link still target the focusable `#about` section. Review at desktop and mobile widths to check heading size, wrapping, spacing, and scroll navigation.
