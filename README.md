# KHUSM

Phase 10: Development Process. The Products gallery is followed by a light, sticky scroll story covering six stages from Discovery to Deployment & Support. Phase 9 (Technologies) remains deferred.

## Local development

Requires Node.js 20.9 or newer and npm. Initial setup used Node.js 22.19.0.

```sh
npm ci
npm run dev
```

Open http://localhost:3000 to review the homepage hero.
Open http://localhost:3000/design-system to review the preserved dark/light design-system preview.
Open http://localhost:3000/motion to review the animation components.

## English and Arabic

The site uses `i18next` with `react-i18next`. Public pages and both component previews are available under `/en` and `/ar`, including `/ar/design-system` and `/ar/motion`. Visiting `/` defaults to English, or redirects to the language saved in the `khusm-locale` cookie. Existing `/motion` and `/design-system` links redirect to the selected language too. The language switcher preserves the current page, query, and section anchor.

`src/app/[lang]/layout.js` validates the locale, sets the server-rendered `lang` and `dir`, and supplies localized metadata and alternate language links. Both locales are generated at build time. `src/i18n/server.js` creates separate i18next instances for server rendering; `I18nProvider` initializes the client with the same bundled resources to avoid a language flash or another translation request.

- `src/i18n/locales/en.js` assembles English translations from the existing content constants and shared interface labels. Images and product IDs stay in the existing asset catalogs.
- `src/i18n/locales/ar.json` contains the Arabic website translations, including form labels, accessibility text, product descriptions, and details.
- `src/i18n/locales/previews.js` contains both languages for the internal component previews.
- Server Components receive a fixed translator from `getTranslations(locale)`. Client Components use `useTranslation()` from `react-i18next`.
- `src/styles/i18n.css` contains language-switcher styles and Arabic typography and RTL adjustments. Noto Sans Arabic is loaded through `next/font`; brand artwork and image rails retain their intended orientation. Arabic text reveals animate complete words to preserve connected lettering.

When adding visible copy, provide matching English and Arabic keys. Localize links with `localizedPath(href, locale)` from `src/i18n/config.js`. Recheck both languages on mobile when changing layouts or translations.

### If animations appear disabled

The default is **Full motion**: the hero, menu, and smooth scrolling start automatically, including when the browser reports reduced motion. Previously saved motion preferences remain respected. The footer preference dropdown has been removed.

If animations were explicitly disabled, use **Enable motion** in the header notice. The choice is saved in localStorage under `khusm-motion-preference`. Saved **Reduced motion** explicitly disables effects; saved **Use system setting** follows the browser preference, including live changes. If storage is unavailable, the choice lasts for the current session.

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

The homepage includes Hero, About, Services, Products, and the authorized Phase 10 Development Process section. Phase 9 (Technologies) and Phase 11 onward remain deferred.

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

`src/constants/navigation.js` is the shared source for desktop, mobile, fallback, and footer links. Update this list as real website sections are implemented. The contact CTA uses `/#contact` so it also works from preview routes.

The sticky header uses the white wordmark on dark at the top of the page and switches to the charcoal wordmark on a light surface after 32px of scrolling. Height remains stable to avoid layout shifts. The header slides away during downward scrolling and returns during upward scrolling. It stays visible near the top, when keyboard focus is inside it, and while the mobile menu is open. Small direction thresholds avoid jitter; passive listeners are cleaned up on navigation/unmount. GSAP handles its entrance; navigation underlines respond to hover, keyboard focus, and the current route. `useScrolled` subscribes to passive scroll events and only re-renders when the threshold changes. Scroll padding keeps anchors clear of the header.

Below 1024px, a native modal dialog provides the mobile menu. It includes an accessible name, an explicit close button, Escape handling, Tab/Shift+Tab wrapping, and native focus restoration. GSAP reveals the entire panel with a 750ms clipping animation and staggered link movement, then closes it over 450ms. Reduced motion bypasses transitions, including when the preference changes while the menu is open. Navigation, browser-history route changes, and switching to desktop dismiss the menu. Tall menus scroll internally on short screens.

The smooth-scroll provider exposes a reference-counted lock through `useScrollLock`. Each lock pauses Lenis and applies a native root overflow lock; releasing the final lock resumes scrolling. Provider recreation after a motion preference change honors existing locks. The mobile menu releases its lock on close, navigation, and unmount. A native details/summary navigation fallback is available before hydration and when JavaScript is disabled.

The footer uses oversized KHUSM lettering, copyright, social icons, and a back-to-top link. `FooterWordmark` layers a teal masked SVG over dark lettering; pointer movement positions the glow, with keyboard focus and touch feedback also supported. The layout scales to mobile without horizontal overflow. Social profile URLs in `Footer.js` are currently unset, so icons are labeled placeholders rather than fabricated links. The previous footer navigation and animation dropdown are removed.

### Layout review

Visit `/` and `/motion`. At desktop width, verify the dark header at the top, light header after scrolling, active links, contact anchor, and footer. At mobile width, open the menu and test Tab, Shift+Tab, Escape, close, and route navigation. Confirm the background stays locked while the menu is open and resumes afterward. Resize an open menu to desktop and check visible focus returns to the home logo. Test a short landscape viewport, reduced motion, and JavaScript-disabled navigation.

## Homepage hero

Hero typography uses Space Grotesk for the headline and strapline, and Inter for copy, labels, and controls. Both variable fonts are loaded with `next/font/google` in `src/lib/fonts.js` and scoped to the hero; other sections retain their existing typography.

`src/components/sections/Hero.js` renders the provided `Hero khusm try.png` character and `Teal Arc on Dark Gradient.png` background with Next.js Image. Both assets are decorative and have empty alt text; all meaningful content is real HTML. Original image files remain unchanged. Reserved image areas and responsive sizes prevent layout shifts; both first-screen assets are preloaded.

Copy and action targets live in `src/constants/home.js`. The hero uses a Software / Solutions. headline, a centered portrait, staggered side copy, and a softly fading lower edge. The headline and portrait share one visual wrapper: text layers above the character at every breakpoint, with a shadow to retain legibility. Narrow screens stack the headline words over the image; tablet and desktop keep the split arrangement. Supporting content flows below the visual on smaller screens. The background extends behind the transparent homepage header, and subtle static grain adds texture.

`HeroMotion` owns one coordinated GSAP entrance timeline for navigation, masked character headline, strapline, supporting text, actions, background, character, and scroll indicator. The navbar skips its independent entrance on the homepage. SplitText splits the two visual headline parts separately, preserving the split layout; the h1 has one stable accessible label. Responsive re-splitting only rebuilds its text tween. Parallax uses a separate nested character wrapper to avoid conflicting transforms. Layout centering uses positioning rather than a transform, so animation cleanup cannot carry a desktop offset into mobile layouts.

The hero's primary action leads to the contact section. Its secondary action and scroll indicator lead to the light About section. The Products gallery follows Services, with the Development Process story after it.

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

## Services section

`src/components/sections/Services.js` renders the section heading. `ServicesShowcase.js` handles the interactive list and sticky preview. Editable copy and image paths live in `src/constants/services.js`; the four services follow the supplied visual reference and remain proposed offerings pending confirmation.

Desktop uses a square image on the left and service links on the right. At viewport heights of 544px or above, ScrollTrigger pins the showcase below the header. Scroll progress activates each of the four services in order, with a final hold before releasing to the logo strip. The existing Lenis wheel damping remains in place. Service anchors map to their stage in the pinned sequence, preserving history and focus with both smooth and native scrolling.

Mobile uses a compact preview and service rows so the complete sequence fits in view. Short windows retain natural scrolling with extra trailing space to keep the next section hidden until the final service is active. Functional activation stays enabled with reduced motion, while decorative transitions follow the saved preference. Scoped cleanup removes pins, spacers, and stage destinations on responsive changes or route navigation. Without JavaScript, descriptions remain inline with native anchors.

The four JPEG files in `public/images/services/` are local illustrative test photographs downloaded from Unsplash's image CDN, not examples of KHUSM client work. Replace them through the constants file when final artwork is available. Original image URLs:

- Web: https://images.unsplash.com/photo-1460925895917-afdab827c52f
- Mobile: https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c
- Design: https://images.unsplash.com/photo-1558655146-9f40138edfeb
- QA: https://images.unsplash.com/photo-1516321318423-f06f85e504b3

### Services review

Visit `/#services`, then scroll down and back up through all four items. Verify that the active link, image, counter, and description stay synchronized. Click a service to check its anchor and focus. Review at 320px, 375px, 768px, 1024px, and 1440px widths, including the sticky mobile preview. Navigate to a preview route and back through Services to check cleanup. Reduced motion should switch content immediately, and disabling JavaScript should reveal all inline descriptions.

## Products gallery

`src/components/sections/Products.js` imports the `products` array from `src/constants/products.js` and server-renders five cards: MEDICARD, HR Management System, MEDI FINANCE, MEDICONSULT, and CLINIC MANAGEMENT SYSTEM. Each contains the supplied category and description. “View details” replaces the proposed stack and opens a native modal with the product information, provided features, and a contact action. Modal opening locks background scrolling; Escape or Close restores it. Existing photos remain explicitly labeled illustrative imagery until real product images are supplied.

`ProductsMotion` enables horizontal movement at 1024px width and 704px height or above when full motion is enabled. The full-viewport scene stays in place using CSS sticky positioning while GSAP ScrollTrigger translates the wide card rail. Scroll distance is derived from the actual rail overflow with a 1.15 multiplier, so the final card and trailing gutter remain fully visible. A progress bar and current-card counter track the journey; nested image movement adds subtle horizontal parallax. No extra wheel handlers, scroll lock, or animation-frame loop is added.

Viewport resizing and ScrollTrigger refresh recalculate the travel distance. GSAP matchMedia/useGSAP cleanup restores rail/image transforms, removes artificial scroll space, and returns to normal document flow when changing routes, reducing motion, or crossing a responsive breakpoint. Tablet, mobile, short windows, reduced-motion mode, and JavaScript-disabled browsing use the natural card grid/list. Keyboard Page Down/Up can advance and reverse the desktop gallery through ordinary page scrolling.

Product cards use five locally stored, related Pexels photos. Images remain labeled illustrative rather than actual product screenshots. Titles stay on one line, the details action aligns right, and desktop information rows have equal reserved height so all gallery images align. Sources:

- MEDICARD: [doctor and patient consultation](https://www.pexels.com/photo/a-doctor-talking-to-a-patient-while-holding-a-tablet-4266936/)
- HR Management System: [team planning](https://www.pexels.com/photo/3184292/)
- MEDI FINANCE: [financial charts on a laptop](https://www.pexels.com/photo/black-and-silver-laptop-with-stock-market-display-on-screen-6770609/)
- MEDICONSULT: [doctors reviewing a tablet](https://www.pexels.com/photo/doctors-standing-with-tablet-5452187/)
- Clinic Management System: [doctor with a tablet](https://www.pexels.com/photo/doctor-sitting-with-tablet-19963125/)

Earlier Unsplash images remain in `public/images/products/` for other sections. Source image identifiers:

- Workspace: `photo-1497366754035-f200968a6e72`
- Explore: `photo-1500530855697-b586d89ba3ee`
- Studio: `photo-1494438639946-1ebd1d20bf85`
- Connect: `photo-1519389950473-47ba0277781c`

### Products review

Open `/#products` on a desktop-sized screen and scroll through all five cards, then reverse direction. Check the current-card counter, progress line, image parallax, and complete visibility of the last card. Open each details panel, close with Escape, and follow its contact link to verify focus and scroll-lock cleanup. Resize to tablet/mobile or a short window and verify all cards are readable in document flow. Navigate to a preview page and return through Products to verify route cleanup.



## Development process

`src/components/sections/Process.js` follows Products with six stages: Discovery, Strategy, Design, Development, Quality Assurance, and Deployment & Support. Each stage pairs a title and concise description with an existing placeholder photograph. Edit the text and image paths in `src/constants/process.js`.

The light mist/teal section is inspired by https://visualsscrolltimeline.framer.website/: alternating text and images sit beside a central numbered timeline. The teal line fills as the reader scrolls, passed markers turn teal, and incoming text sharpens into focus. Images have subtle scroll-linked movement. Numbered links use the existing Lenis anchor handling, history, and focus behavior.

`ProcessMotion` uses scoped GSAP/ScrollTrigger with cleanup when motion preferences change. All stages stay in normal document flow. Below 768px, the timeline moves to the left and each stage stacks its text above its image. Reduced motion keeps the functional progress indicator while removing blur and parallax. JavaScript-disabled browsing retains all server-rendered stages.

Review `/#process`, scroll through all six stages and back, and select numbered markers. Check that the line fills between the first and last marker and follows reverse scrolling. Review desktop, tablet, and narrow mobile layouts. Toggle Reduced motion and Full motion to verify blur and parallax are removed/restored. Process is included in shared header, mobile, and footer navigation.

## Why us

`src/components/sections/WhyUs.js` follows Process with a dark comparison section, teal glow, and two translucent cards. Text is maintained in `src/constants/why-us.js`. `WhyUsMotion` opens the cards apart from the center as the section enters view, then reveals the two circular labels. The animation follows and reverses with scrolling. Below 768px, the cards stack around the labels and use vertical movement. Reduced motion and JavaScript-disabled browsing show the complete comparison without animation. Review `/#why-us` on desktop/mobile, reverse scroll, resize, and toggle motion preferences.

## About image and logo showcase

About pairs its existing copy with `public/images/about/team.jpg` ([photo source](https://www.pexels.com/photo/3184292/)). A dark text layer reveals from left to right over the large About us heading as the reader scrolls; image movement is also scroll-linked. The base heading remains readable, and reduced motion shows the complete layer without animation.

`LogoSlider` follows About with a dark, continuous white-logo showcase. `src/constants/logos.js` holds six fictional test wordmarks, not client claims. Logos grow toward the center and shrink toward the sides. The existing GSAP ticker drives the loop; it pauses offscreen, on hover, and through the accessible pause button. Duplicate marks are hidden from assistive technology. Reduced-motion and JavaScript-disabled modes show a manually scrollable row. Review desktop/mobile, center scaling, pause/resume, responsive resizing, and motion preference cleanup.

## Contact

`src/components/sections/Contact.js` follows Why us with a light sage background, large Space Grotesk heading to the left of the inquiry form, and a stacked mobile layout. `src/constants/contact.js` contains the heading and service choices. The transparent “Send Your Message” button has an expanding underline and arrow movement on hover/focus, plus a repeatable arrow animation on valid submission. The form validates name, email, service, and project details, then displays a local message preview with focus moved to the preview. Per the current test-only scope, nothing is sent or stored and no delivery success is claimed. Connect a delivery service when real contact details are provided. `ContactMotion` adds scoped entrance reveals and respects the shared motion setting. Header, menu, hero, and footer contact links reach the section; `#contact` appears only once. Review `/#contact` at desktop/mobile sizes and check validation, keyboard service selection, button animations, preview, and navigation from `/motion`.
