# Frontend Animation, Interactive UI & Visual Experience — AI Developer Reference

**Purpose:** Technical reference for AI coding agents implementing modern, interactive, visually impressive websites.

**Target stack:**
- React
- TypeScript
- Tailwind CSS
- Vite or an existing React framework
- Modern JavaScript / ES Modules

**Primary objective:** Create professional, polished, responsive websites with sophisticated animations, micro-interactions, interactive backgrounds, 3D experiences, and excellent user experience without compromising performance, accessibility, or maintainability.

---

# 1. AI IMPLEMENTATION INSTRUCTIONS

When working on a website, follow these rules:

1. Inspect the existing project before installing dependencies.
2. Identify the existing framework, React version, styling solution, and installed libraries.
3. Reuse existing dependencies whenever possible.
4. Do not introduce multiple libraries that solve exactly the same problem without a clear justification.
5. Use TypeScript and avoid `any`.
6. Keep animation logic separate from business logic.
7. Prefer reusable components and hooks.
8. Respect the existing project architecture and naming conventions.
9. Ensure all animations work on desktop, tablet, and mobile.
10. Respect `prefers-reduced-motion`.
11. Avoid excessive animations that interfere with reading, navigation, or user interactions.
12. Optimize animation performance and avoid unnecessary React re-renders.
13. Clean up event listeners, observers, animation timelines, and other resources.
14. Use lazy loading for expensive visual experiences.
15. Never sacrifice functionality or accessibility for visual effects.

## Library selection priorities

| Requirement | Preferred library |
|---|---|
| React component animations | Motion |
| Advanced scroll animations | GSAP |
| Cursor particle effects | tsParticles |
| Ready-made animated React components | React Bits |
| Animated UI component collection | Magic UI |
| Advanced visual effects | Aceternity UI |
| Smooth scrolling | Lenis |
| 3D scenes | React Three Fiber |
| Interactive 3D design | Spline |
| Vector animations | Rive |
| JSON-based animations | Lottie |
| Accessible UI components | shadcn/ui |
| Icons | Lucide |
| Toast notifications | Sonner |
| Charts | Recharts |
| Carousels | Embla Carousel |
| Command menus | cmdk |

---

# 2. ANIMATION LIBRARIES

## 2.1 Motion (formerly Framer Motion)

**Official website:** https://motion.dev/

**Purpose:** React animation library for building smooth, declarative UI animations and interactions.

### Capabilities
- Component entrance and exit animations.
- Hover and tap interactions.
- Spring-based animations.
- Drag and gesture interactions.
- Layout animations.
- Animated page transitions.
- Scroll-triggered animations.
- Shared layout transitions.

### Installation

```bash
npm install motion
```

### Basic implementation

```tsx
import { motion } from "motion/react";

export function AnimatedCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.4 }}
      className="rounded-xl p-6 shadow-lg"
    >
      <h2>Interactive Card</h2>
      <p>Animated using Motion.</p>
    </motion.div>
  );
}
```

### Recommended use cases
- Hero section animations.
- Navigation transitions.
- Modal animations.
- Animated dropdowns.
- Interactive buttons.
- Card hover effects.
- Tab transitions.
- Animated lists.

### Implementation guidelines
- Use `AnimatePresence` for exit animations.
- Use layout animations for elements that change position.
- Prefer transform and opacity animations.
- Avoid animating expensive layout properties unnecessarily.
- Use reduced-motion settings.
- Keep animations consistent throughout the application.

**Use Motion when:** Animating React components and interactive UI elements.

---

## 2.2 GSAP

**Official website:** https://gsap.com/

**Purpose:** Advanced JavaScript animation platform for complex animation sequences and timelines.

### Capabilities
- Complex animation timelines.
- Scroll-triggered animations.
- Parallax effects.
- SVG animations.
- Horizontal scrolling sections.
- Pinning elements during scrolling.
- Staggered animations.
- Advanced sequencing.

### Installation

```bash
npm install gsap
```

### Basic implementation

```tsx
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function AnimatedHeading() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const animation = gsap.fromTo(
      headingRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
      }
    );

    return () => animation.revert();
  }, []);

  return <h1 ref={headingRef}>Welcome</h1>;
}
```

### ScrollTrigger installation

```bash
npm install gsap
```

### Recommended use cases
- Cinematic landing pages.
- Scroll-based storytelling.
- Parallax sections.
- Horizontal scrolling experiences.
- Complex SVG animations.
- Animated website introductions.

### Implementation guidelines
- Use GSAP Context when working with React components.
- Revert animations during component cleanup.
- Register plugins properly.
- Avoid conflicting GSAP and Motion animations on the same element.
- Use ScrollTrigger refresh when dynamically changing layout dimensions.

**Use GSAP when:** Building advanced animation sequences and scroll-driven experiences.

---

## 2.3 AutoAnimate

**Official website:** https://auto-animate.formkit.com/

**Purpose:** Automatically animate changes in the layout of elements.

### Capabilities
- List insertion animations.
- List removal animations.
- Reordering transitions.
- Dynamic layout changes.
- Filtering animations.

### Installation

```bash
npm install @formkit/auto-animate
```

### Basic implementation

```tsx
import { useAutoAnimate } from "@formkit/auto-animate/react";

export function AnimatedList() {
  const [parent] = useAutoAnimate();

  return (
    <ul ref={parent}>
      <li>First item</li>
      <li>Second item</li>
      <li>Third item</li>
    </ul>
  );
}
```

**Use AutoAnimate when:** Adding smooth transitions to dynamic lists and layouts without writing complicated animation logic.

---

# 3. CURSOR EFFECTS AND PARTICLE ANIMATIONS

## 3.1 tsParticles

**Official website:** https://particles.js.org/

**Purpose:** Interactive particle animation engine for creating dynamic backgrounds and mouse-responsive visual effects.

### Capabilities
- Mouse-following particles.
- Particle trails.
- Particle connections.
- Interactive hover effects.
- Click-to-create particles.
- Floating particle backgrounds.
- Repulsion and attraction effects.
- Shape-based particles.

### Installation

```bash
npm install @tsparticles/react @tsparticles/slim
```

### Basic React implementation

{% raw %}
```tsx
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useCallback } from "react";
import type { Engine } from "@tsparticles/engine";

export function ParticleBackground() {
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: { enable: false },
        particles: {
          number: { value: 45 },
          color: { value: "#ffffff" },
          links: {
            enable: true,
            distance: 150,
            opacity: 0.3,
          },
          move: {
            enable: true,
            speed: 1,
          },
          size: {
            value: { min: 1, max: 3 },
          },
        },
        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "grab",
            },
            onClick: {
              enable: true,
              mode: "push",
            },
          },
          modes: {
            grab: { distance: 140 },
            push: { quantity: 3 },
          },
        },
      }}
    />
  );
}
```
{% endraw %}

**TypeScript note:** Verify the `Engine` type and initialization callback signature against the installed tsParticles version. Use the exact exported types supported by that version.

### Recommended use cases
- Interactive hero backgrounds.
- Mouse-reactive particles.
- Futuristic landing pages.
- Technology-themed backgrounds.
- Ambient animated backgrounds.

### Performance guidelines
- Limit particle count.
- Avoid excessive particle connections.
- Disable unnecessary effects on mobile.
- Avoid placing multiple particle engines on the same page.
- Ensure particle layers do not block user interactions.

**Use tsParticles when:** Implementing mouse-responsive particle backgrounds and particle-based visual effects.

---

## 3.2 React Bits

**Official website:** https://www.reactbits.dev/

**Purpose:** Collection of reusable animated React components and visual effects.

### Capabilities
- Animated text.
- Cursor interactions.
- Background effects.
- Interactive cards.
- Distortion effects.
- Particle effects.
- Visual transitions.
- Hover animations.

### Installation

React Bits components are generally copied into your project or installed using the available component installation instructions.

There is no single universal installation command for every component.

### Recommended use cases
- Animated hero sections.
- Interactive portfolio cards.
- Text reveal effects.
- Custom cursor effects.
- Distinctive landing page elements.

### Implementation guidelines
- Inspect component dependencies before copying.
- Verify the Tailwind and React requirements.
- Keep copied components maintainable.
- Avoid installing duplicate dependencies.
- Customize styles to match the website's design system.

**Use React Bits when:** You want ready-made visual effects without implementing every animation from scratch.

---

# 4. ADVANCED UI COMPONENT COLLECTIONS

## 4.1 Magic UI

**Official website:** https://magicui.design/

**Purpose:** Animated React components built for modern interfaces.

### Capabilities
- Animated marquee.
- Shimmering buttons.
- Animated borders.
- Number counters.
- Particles.
- Text animations.
- Animated backgrounds.
- Interactive cards.

### Installation

Magic UI components can be added using their component installation instructions.

Many components are copied into the project rather than imported from one universal package.

### Recommended use cases
- SaaS landing pages.
- Product marketing pages.
- Feature sections.
- Animated statistics.
- Technology-focused portfolios.

**Use Magic UI when:** You need polished, ready-made animated components.

---

## 4.2 Aceternity UI

**Official website:** https://ui.aceternity.com/

**Purpose:** Collection of modern React and Tailwind components with advanced visual effects.

### Capabilities
- Spotlight effects.
- 3D card effects.
- Glowing borders.
- Background gradients.
- Animated tooltips.
- Text reveal effects.
- Interactive backgrounds.
- Animated navigation components.

### Installation

Follow the individual component installation instructions.

Many components use Tailwind CSS, Motion, and additional dependencies.

### Recommended use cases
- Portfolio websites.
- Landing pages.
- Product showcase sections.
- Interactive feature cards.
- Hero sections.

**Use Aceternity UI when:** Creating visually rich components with sophisticated effects.

---

## 4.3 shadcn/ui

**Official website:** https://ui.shadcn.com/

**Purpose:** Customizable, accessible React UI components.

### Capabilities
- Dialogs.
- Dropdown menus.
- Navigation menus.
- Forms.
- Tables.
- Tooltips.
- Tabs.
- Cards.
- Command interfaces.

### Installation

```bash
npx shadcn@latest init
```

Add individual components:

```bash
npx shadcn@latest add button
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
npx shadcn@latest add tabs
```

### Recommended use cases
- Admin dashboards.
- SaaS applications.
- User interfaces.
- Complex forms.
- Data management screens.

### Implementation guidelines
- Maintain consistent component variants.
- Customize themes centrally.
- Use accessible component patterns.
- Avoid duplicating existing components.

**Use shadcn/ui when:** Building professional, reusable application interfaces.

---

# 5. 3D WEB EXPERIENCES

## 5.1 Three.js

**Official website:** https://threejs.org/

**Purpose:** JavaScript 3D graphics library for creating interactive 3D experiences in the browser.

### Capabilities
- 3D objects.
- 3D scenes.
- Lighting and shadows.
- Materials and textures.
- Particle simulations.
- Camera movement.
- 3D product visualization.
- WebGL rendering.

### Installation

```bash
npm install three
npm install -D @types/three
```

### Recommended use cases
- Interactive 3D hero sections.
- Product visualization.
- Animated backgrounds.
- 3D presentations.
- Interactive environments.

**Use Three.js when:** Building custom 3D experiences with direct control over the rendering engine.

---

## 5.2 React Three Fiber

**Official website:** https://r3f.docs.pmnd.rs/

**Purpose:** React renderer for Three.js, allowing developers to create 3D scenes using React components.

### Installation

```bash
npm install three @react-three/fiber
npm install @react-three/drei
npm install -D @types/three
```

### Basic implementation

```tsx
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function Cube() {
  return (
    <mesh>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
}

export function Scene() {
  return (
    <div className="h-[500px]">
      <Canvas>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 2, 5]} />
        <Cube />
        <OrbitControls />
      </Canvas>
    </div>
  );
}
```

### Recommended use cases
- React-based 3D scenes.
- Interactive product displays.
- 3D portfolio sections.
- Animated environments.
- Mouse-responsive objects.

**Use React Three Fiber when:** Building Three.js experiences inside a React application.

---

## 5.3 Spline

**Official website:** https://spline.design/

**Purpose:** Browser-based 3D design platform for creating interactive 3D scenes without manually writing all the rendering code.

### Capabilities
- 3D object design.
- Interactive scenes.
- Mouse interactions.
- Camera animations.
- 3D website backgrounds.
- Interactive product presentations.

### Integration

Spline scenes can be embedded into websites using its supported viewer or React integration.

Consult the official integration documentation for the current package and usage.

### Recommended use cases
- Interactive hero backgrounds.
- 3D product showcases.
- Portfolio presentations.
- Animated visual storytelling.

**Use Spline when:** You want custom-designed 3D scenes without building every object and animation programmatically.

---

# 6. VECTOR AND ILLUSTRATION ANIMATIONS

## 6.1 Rive

**Official website:** https://rive.app/

**Purpose:** Interactive animation design platform for vector animations and state-driven interactions.

### Capabilities
- Interactive illustrations.
- Animated characters.
- Button animations.
- State machines.
- Interactive UI elements.
- Vector-based animations.

### Integration

Rive provides React runtime integrations.

Follow its official React runtime documentation for the current installation and component APIs.

### Recommended use cases
- Interactive onboarding.
- Animated buttons.
- Empty states.
- Custom characters.
- Interactive illustrations.

**Use Rive when:** Animations must respond to application state, user input, or complex interactions.

---

## 6.2 LottieFiles

**Official website:** https://lottiefiles.com/

**Purpose:** Platform and tooling for lightweight vector-based animations, including Lottie animation assets.

### Capabilities
- Loading animations.
- Success animations.
- Error illustrations.
- Animated icons.
- Empty-state illustrations.
- UI animations.

### Installation

```bash
npm install lottie-react
```

### Basic implementation

```tsx
import Lottie from "lottie-react";
import animationData from "./loading.json";

export function LoadingAnimation() {
  return (
    <div className="w-48">
      <Lottie
        animationData={animationData}
        loop
        autoplay
      />
    </div>
  );
}
```

### Recommended use cases
- API loading indicators.
- Empty states.
- Payment success screens.
- Error states.
- Animated illustrations.

**Use Lottie when:** You need reusable animations that do not require complex interaction logic.

---

# 7. SCROLLING AND PAGE TRANSITIONS

## 7.1 Lenis

**Official website:** https://lenis.darkroom.engineering/

**Purpose:** Smooth scrolling library for more controlled and fluid scrolling experiences.

### Installation

```bash
npm install lenis
```

### Capabilities
- Smooth scrolling.
- Scroll control.
- Scroll event integration.
- Integration with GSAP.
- Improved scrolling consistency.

### Recommended use cases
- Portfolio websites.
- Marketing landing pages.
- Scroll-driven storytelling.
- Parallax sections.

### Implementation guidelines
- Avoid introducing conflicting scroll managers.
- Test touch and mobile scrolling.
- Ensure anchor links still work correctly.
- Respect reduced-motion preferences.
- Use GSAP integration when combining Lenis and ScrollTrigger.

**Use Lenis when:** You want controlled, smooth scrolling behavior.

---

## 7.2 GSAP ScrollTrigger

**Official website:** https://gsap.com/docs/v3/Plugins/ScrollTrigger/

**Purpose:** GSAP plugin for triggering animations based on scroll position.

### Capabilities
- Scroll-based animations.
- Pinned sections.
- Horizontal scrolling.
- Parallax effects.
- Scroll progress indicators.
- Timeline synchronization.

### Recommended use cases
- Animated storytelling.
- Product presentations.
- Long-form landing pages.
- Scroll-based hero transitions.

**Use ScrollTrigger when:** Animation progress needs to be synchronized with the visitor's scroll position.

---

# 8. ICONS, THEMING, AND DESIGN UTILITIES

## 8.1 Lucide

**Official website:** https://lucide.dev/

**Purpose:** Consistent, lightweight SVG icon library.

### Installation

```bash
npm install lucide-react
```

### Example

```tsx
import { Search, Menu, ArrowRight } from "lucide-react";

export function NavigationIcons() {
  return (
    <div className="flex gap-4">
      <Search size={20} />
      <Menu size={20} />
      <ArrowRight size={20} />
    </div>
  );
}
```

**Use Lucide when:** You need consistent icons across your application.

---

## 8.2 TweakCN

**Official website:** https://tweakcn.com/

**Purpose:** Visual customization tool for shadcn/ui themes.

### Capabilities
- Theme customization.
- Color palettes.
- CSS variables.
- Typography adjustments.
- Theme generation.

**Use TweakCN when:** Customizing the visual identity of a shadcn/ui application.

---

## 8.3 Hover.dev

**Official website:** https://www.hover.dev/

**Purpose:** Collection of interactive UI components and hover effects.

### Capabilities
- Animated buttons.
- Hover transitions.
- Interactive cards.
- Visual interactions.
- UI inspiration.

**Use Hover.dev when:** Looking for interactive component ideas and hover implementations.

---

# 9. DATA VISUALIZATION AND INTERACTIVE COMPONENTS

## 9.1 React CountUp

**Official website:** https://www.npmjs.com/package/react-countup

**Purpose:** Animated numerical counters.

### Installation

```bash
npm install react-countup
```

### Example

```tsx
import CountUp from "react-countup";

export function Statistics() {
  return (
    <div>
      <CountUp
        start={0}
        end={12500}
        duration={2}
        separator=","
      />
    </div>
  );
}
```

**Use CountUp when:** Displaying animated metrics, revenue, user counts, or statistics.

---

## 9.2 Recharts

**Official website:** https://recharts.org/

**Purpose:** React charting library for data visualization.

### Installation

```bash
npm install recharts
```

### Capabilities
- Line charts.
- Bar charts.
- Area charts.
- Pie charts.
- Responsive charts.
- Interactive tooltips.

**Use Recharts when:** Displaying dashboards, analytics, business metrics, and statistics.

---

## 9.3 Embla Carousel

**Official website:** https://www.embla-carousel.com/

**Purpose:** Lightweight carousel library with customizable scrolling behavior.

### Installation

```bash
npm install embla-carousel-react
```

### Capabilities
- Responsive carousels.
- Drag interactions.
- Looping slides.
- Custom navigation.
- Snap scrolling.

**Use Embla when:** Building product galleries, testimonials, image sliders, and featured content sections.

---

# 10. NOTIFICATIONS AND COMMAND INTERFACES

## 10.1 Sonner

**Official website:** https://sonner.emilkowal.ski/

**Purpose:** Toast notification component for React.

### Installation

```bash
npm install sonner
```

### Example

```tsx
import { Toaster, toast } from "sonner";

export function NotificationExample() {
  return (
    <>
      <Toaster position="top-right" />

      <button
        onClick={() => toast.success("Changes saved!")}
      >
        Save
      </button>
    </>
  );
}
```

### Capabilities
- Success notifications.
- Error notifications.
- Loading notifications.
- Promise-based notifications.
- Custom toast content.

**Use Sonner when:** Providing feedback for user actions and API operations.

---

## 10.2 cmdk

**Official website:** https://cmdk.paco.me/

**Purpose:** Command menu component for creating keyboard-driven interfaces.

### Installation

```bash
npm install cmdk
```

### Capabilities
- Command palettes.
- Searchable actions.
- Keyboard navigation.
- Quick navigation.
- Application shortcuts.

### Recommended use cases
- Ctrl + K command menus.
- Dashboard navigation.
- Quick actions.
- Searchable application commands.

**Use cmdk when:** Building keyboard-friendly command interfaces similar to developer tools.

---

# 11. VISUAL QUALITY AND PERFORMANCE REQUIREMENTS

The AI must consider these requirements when implementing visual effects.

## Animation performance

Prefer:
- `transform`
- `opacity`
- GPU-friendly rendering where appropriate
- `requestAnimationFrame` for custom animation loops
- Intersection Observer for visibility detection
- Lazy loading for expensive experiences

Avoid:
- Excessive DOM manipulation.
- Unnecessary React state updates on every mouse movement.
- Animating large areas with expensive filters.
- Excessive box shadows and blur effects.
- Unnecessary continuous animations.
- Too many simultaneously running particle systems.

## Cursor effect requirements

When implementing cursor effects:

1. Use a custom cursor only on devices with a fine pointer.
2. Preserve the native cursor on touch devices.
3. Do not hide the cursor without providing an accessible alternative.
4. Use pointer events and efficient animation updates.
5. Avoid blocking clicks or selections.
6. Keep the effect subtle enough not to distract users.
7. Disable or simplify effects on low-performance devices.

## Accessibility requirements

- Respect `prefers-reduced-motion`.
- Preserve keyboard navigation.
- Maintain visible focus indicators.
- Avoid motion that causes disorientation.
- Never communicate important information through animation alone.
- Ensure interactive elements have accessible labels.

## Responsive requirements

**Desktop:**
- Full interactive cursor effects.
- More elaborate background animations.
- Optional 3D experiences.

**Tablet:**
- Reduced animation complexity.
- Simplified particle effects.
- Touch-friendly interactions.

**Mobile:**
- No desktop cursor effects.
- Reduced particle counts.
- Optimized 3D rendering.
- Avoid unnecessary background animation.
- Maintain fast loading and smooth scrolling.

---

# 12. RECOMMENDED PROJECT ARCHITECTURE

For a React + TypeScript application, organize reusable visual components separately.

Example:

```text
src/
├── components/
│   ├── animations/
│   │   ├── FadeIn.tsx
│   │   ├── RevealText.tsx
│   │   ├── PageTransition.tsx
│   │   └── AnimatedCounter.tsx
│   │
│   ├── effects/
│   │   ├── CustomCursor.tsx
│   │   ├── ParticleBackground.tsx
│   │   ├── SpotlightEffect.tsx
│   │   └── MagneticButton.tsx
│   │
│   ├── 3d/
│   │   ├── Scene.tsx
│   │   └── InteractiveObject.tsx
│   │
│   ├── ui/
│   │   └── ...
│   │
│   └── layout/
│       └── ...
│
├── hooks/
│   ├── useReducedMotion.ts
│   ├── useMediaQuery.ts
│   └── usePointer.ts
│
├── lib/
│   ├── animations.ts
│   └── utils.ts
│
└── styles/
    └── ...
```

This is a suggested structure, not a mandatory one. Adapt it to the existing application's conventions.

---

# 13. COMBINATION GUIDELINES

The following combinations are recommended:

| Combination | Result |
|---|---|
| Motion + shadcn/ui | Animated application components |
| GSAP + ScrollTrigger | Advanced scroll animations |
| Lenis + GSAP | Smooth scrolling with scroll-driven animations |
| tsParticles + Motion | Interactive particle backgrounds with animated UI |
| React Bits + Tailwind | Ready-made custom visual components |
| Aceternity UI + Motion | Advanced visual interactions |
| React Three Fiber + Drei | Interactive 3D environments |
| Rive + React | Interactive vector illustrations |
| Lottie + React | Lightweight animated illustrations |
| Recharts + Motion | Animated dashboard visualizations |
| Sonner + shadcn/ui | Professional application feedback |

Avoid combining competing animation engines on the same element.

---

# 14. IMPLEMENTATION WORKFLOW FOR AI AGENTS

Whenever asked to improve a website visually, follow this workflow:

### Phase 1: Audit

Inspect:
- Existing components.
- Current styling system.
- Existing dependencies.
- Page structure.
- Responsive behavior.
- Current performance issues.

### Phase 2: Design

Identify:
- Which sections need animations.
- Which interactions improve usability.
- Which visual effects are appropriate.
- Which libraries are necessary.
- Which effects should be disabled on mobile.

### Phase 3: Plan

Prepare an implementation plan that identifies:
- Components to create.
- Dependencies to install.
- Files to modify.
- Animation behavior.
- Accessibility requirements.
- Performance considerations.

### Phase 4: Implementation

Implement:
- Reusable components.
- Animation hooks.
- Interactive effects.
- Responsive styling.
- Appropriate loading behavior.

### Phase 5: Verification

Check:
- TypeScript errors.
- Build errors.
- Console errors.
- Animation cleanup.
- Mobile responsiveness.
- Keyboard accessibility.
- Reduced-motion support.
- Performance regressions.

### Phase 6: Final review

Ensure the website feels cohesive rather than a collection of unrelated visual effects.

---

# 15. FINAL DESIGN PRINCIPLE

The objective is not to use every available animation library.

The objective is to create a website that feels:

- Modern.
- Professional.
- Interactive.
- Responsive.
- Fast.
- Accessible.
- Visually consistent.
- Technically well-engineered.

Prioritize meaningful interactions over decorative animations.

A professional website should impress visitors through its overall experience, not simply through the number of effects it contains.

**End of AI Developer Reference.**