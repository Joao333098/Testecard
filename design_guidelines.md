# Design Guidelines: Interactive AI Selection Interface

## Design Approach
**Utility-Focused Interactive Experience** - This is a specialized interactive tool focused on elegant animations and user engagement through progressive disclosure. The design prioritizes fluid motion, visual hierarchy through animation states, and immersive focus mechanisms.

## Core Design Principles

### 1. Animation Philosophy
- **Fluid Motion**: All transitions use smooth easing curves (cubic-bezier) with no abrupt cuts
- **Sequential Revelation**: Content appears progressively to guide user attention
- **Responsive Feedback**: Every interaction provides clear visual confirmation
- **Depth Through Motion**: Use vertical movement and scale to create hierarchy

### 2. Layout System

**Initial State (Three Elements)**
- Horizontal centering with elements arranged in a row
- Use Tailwind spacing: `gap-8` between elements (2rem)
- Container: `max-w-4xl mx-auto` for comfortable viewing
- Vertical centering: `min-h-screen flex items-center justify-center`

**Element Cards/Icons**
- Dimensions: `w-64 h-80` for card format or `w-32 h-32` for icon format
- Padding: `p-6` for internal spacing
- Rounded corners: `rounded-2xl` for modern aesthetic
- Shadow: `shadow-lg` initially, `shadow-2xl` when hovered

### 3. Typography Hierarchy

**Primary (Card Titles)**
- Font: Inter or Poppins via Google Fonts CDN
- Size: `text-2xl` (1.5rem)
- Weight: `font-semibold` (600)

**Secondary (Card Descriptions)**
- Size: `text-base` (1rem)
- Weight: `font-normal` (400)
- Opacity: `opacity-80` for subtle hierarchy

**Content Blocks (Revealed Content)**
- Headings: `text-xl font-semibold`
- Body: `text-base leading-relaxed`
- Max-width: `max-w-2xl` for readability

### 4. Component Library

**Three Initial Elements**
- Card Structure: Container with icon/image area + title + brief description
- Border: `border border-opacity-20` for subtle definition
- Backdrop: `backdrop-blur-sm` for glass-morphism effect (optional depth layer)

**Selected Element (Active State)**
- Scale: Transform from `scale-100` to `scale-110` during ascent
- Position: Absolute positioning to enable vertical movement
- Z-index: `z-50` to ensure it floats above other content

**Content Reveal Blocks**
- Container: `space-y-6` for vertical rhythm between blocks
- Each block: `opacity-0` initially, animate to `opacity-100`
- Slide direction: Either `translate-x-8` (left to right) or `translate-y-4` (top to bottom)

**Background Overlay**
- Full screen: `fixed inset-0`
- Blur: `backdrop-blur-md`
- Darken: `bg-black bg-opacity-40`
- Transition: Fade in over 400ms when element selected

### 5. Animation Specifications

**Initial Reveal Sequence**
- Element 1: Delay 0ms, fade-in 600ms + gentle float up (`translate-y-4` to `translate-y-0`)
- Element 2: Delay 200ms, same animation
- Element 3: Delay 400ms, same animation
- Gentle Oscillation: Optional subtle keyframe animation for breathing effect

**Click Interaction - Ascent Animation**
- Duration: 800ms
- Easing: `cubic-bezier(0.34, 1.56, 0.64, 1)` (gentle bounce)
- Vertical Path: From center to `top-20` position with curved trajectory
- Scale: From `scale-100` to `scale-110` smoothly
- Simultaneous: Background overlay fades in over 400ms

**Content Progressive Reveal**
- First content block: Delay 900ms after click (allows ascent to complete)
- Subsequent blocks: Stagger by 150ms each
- Animation: Combine fade-in (opacity 0→1) + slide (translate 0→position)
- Duration per block: 500ms

**Subtle Micro-Interactions**
- Hover on cards: Gentle lift (`-translate-y-2`), shadow enhancement
- Transition: `transition-all duration-300 ease-out`

### 6. Spacing & Rhythm

**Consistent Units**
- Primary spacing scale: Tailwind units of `4, 6, 8, 12, 16, 20`
- Section padding: `py-20` for generous breathing room
- Content block gaps: `gap-6` or `space-y-6`

**Vertical Rhythm**
- Initial elements: Center vertically with `min-h-screen`
- Content reveal area: Adequate spacing below elevated element (`mt-32`)

### 7. Depth & Layering

**Z-Index Hierarchy**
- Background: `z-0`
- Unselected elements: `z-10` (fade to lower opacity when another selected)
- Overlay: `z-40`
- Selected element: `z-50`
- Revealed content: `z-30` (appears between overlay and selected element)

**Shadow Strategy**
- Resting state: `shadow-lg`
- Hover: `shadow-xl`
- Elevated (selected): `shadow-2xl` with higher spread

### 8. Icons
- Use **Heroicons** (outline style) via CDN for consistency
- Icon size within cards: `w-12 h-12` or `w-16 h-16`
- Placement: Top of card, centered

### 9. Responsive Behavior

**Desktop (lg:)**
- Three elements horizontal: `flex-row gap-8`
- Wide content blocks with multi-column layouts where appropriate

**Tablet (md:)**
- Maintain horizontal if space allows, reduce gap to `gap-6`
- Content blocks stack naturally

**Mobile (base)**
- Stack three elements vertically: `flex-col gap-6`
- Selected element moves to top with adjusted animation
- Content reveals below in single column

### 10. Accessibility & Usability

- All interactive elements have clear focus states: `focus:ring-2 focus:ring-offset-2`
- Reduced motion support: Respect `prefers-reduced-motion` media query
- Keyboard navigation: Tab through elements, Enter/Space to select
- ARIA labels for screen readers on interactive cards

## Images
No hero image required. This is an interface-focused experience where the three initial elements ARE the hero. If icons alone feel insufficient, consider using abstract geometric patterns or AI-themed illustrations within each card to represent different AI options.

---

**Critical Implementation Notes:**
- Animation timing is crucial - test and refine easing curves for smooth feel
- Ensure overlay doesn't block ability to deselect/go back
- All animations should complete before enabling new interactions
- Maintain 60fps by using CSS transforms (not margin/padding animations)