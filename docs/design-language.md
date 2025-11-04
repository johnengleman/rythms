# Habit Tracker Design Language

## Core Principle
*Calm confidence, not anxious urgency*

---

## Visual Philosophy: Flow & Curves

**CRITICAL: No straight lines anywhere**

Everything should flow organically - curves create calm, straight lines create tension.

### What this means:
- âœ… **All cards:** Rounded corners (16px+ radius minimum)
- âœ… **Ground line:** Gentle rolling curves, never flat
- âœ… **Mountains:** Organic flowing shapes, not geometric triangles
- âœ… **Buttons:** Pill-shaped or rounded rectangles
- âœ… **Dividers:** If needed, use subtle curved lines or gradients
- âœ… **Animations:** Ease curves, never linear motion
- âœ… **Typography containers:** Soft rounded backgrounds

### What to avoid:
- âŒ Sharp corners (90Â° angles)
- âŒ Straight horizontal lines
- âŒ Rigid geometric shapes
- âŒ Boxy grid layouts
- âŒ Hard edges anywhere

**Think:** Nature, water, clouds, hills - everything flows

---

## Personality

- **Warm, not cold** - Soft colors, not stark black/white
- **Encouraging, not pushy** - Gentle nudges, never guilt
- **Spacious, not cramped** - Breathing room between elements
- **Smooth, not sharp** - Rounded corners, gradual transitions
- **Organic, not rigid** - Flowing curves, natural shapes

---

## Visual Analogies

### Aim for:
- Morning sunlight through curtains
- A well-designed notebook
- A supportive personal trainer
- Gentle ocean waves
- Rolling hills at dawn

### Avoid:
- Harsh fluorescent lighting
- Medical charts
- Drill sergeant
- Sharp geometric patterns
- Corporate office aesthetics

---

## Reference Apps for Vibe

- **Things 3** - Clean, clear hierarchy
- **Headspace** - Warm colors, breathing room
- **Streaks** - Simple, confident, no fluff
- **Alto's Adventure** - Flowing landscapes, peaceful motion
- **Monument Valley** - Organic curves, soft colors

---

## Color Palette

### Sky (changes with time of day):
- **Dawn:** `['#FFB6C1', '#FFE4B5']` (pink to peach)
- **Morning:** `['#87CEEB', '#E0F6FF']` (light blue to cream)
- **Afternoon:** `['#4A90E2', '#87CEEB']` (bright blue)
- **Evening:** `['#FF6B35', '#FFB347']` (orange to coral)
- **Night:** `['#2C3E50', '#34495E']` (deep blue-gray)

### UI Elements:
- **Primary cards:** White with subtle shadows
- **Completed habits:** Soft green accents
- **Past/missed:** Soft red/pink (not harsh)
- **Progress:** Gentle green gradients
- **Text:** Dark gray (`#1f2937`), not pure black
- **Secondary text:** Medium gray (`#9ca3af`)

### Mountains & Ground:
- Mountains: Muted blue-grays with transparency
- Ground: Soft greens with gentle gradients

---

## Typography

- **Headers:** SF Pro Display, 600 weight
- **Body:** SF Pro Text, 400-500 weight  
- **Numbers:** SF Pro Rounded (softer than mono)
- **Never:** Hard geometric fonts

**Hierarchy through size and weight, not harsh color contrast**

---

## Spacing & Layout

- **Generous padding:** 20-24px minimum
- **Card spacing:** 16-20px between elements
- **Floating elements:** Always have shadow/elevation
- **No tight grids:** Let elements breathe

---

## Motion & Animation

- **Easing:** Cubic bezier curves, never linear
- **Timing:** 200-400ms for most transitions
- **Parallax:** Different layers move at different speeds
- **Scroll:** Smooth momentum, natural deceleration
- **Completion:** Gentle sparkle/fade, not jarring pops

**Everything should feel like it's gliding, not snapping**

---

## Interaction Principles

- **One tap to complete** - No confirmations
- **Haptic feedback** - Gentle vibration on completion
- **Visual feedback** - Immediate response (<100ms)
- **Forgiving gestures** - Large tap targets
- **Natural scrolling** - Horizontal swipe through time

---

## What NOT to Include

- âŒ Gamification (no cartoon mascots, coins, badges)
- âŒ Clinical language (no medical terminology)
- âŒ Guilt trips (no "you failed" messaging)
- âŒ Aggressive colors (no bright reds or harsh warnings)
- âŒ Cluttered information (maximum 3 pieces of info per card)
- âŒ Exclamation marks or ALL CAPS
- âŒ Sharp geometric patterns
- âŒ Straight lines or hard edges

---

## The "Curve Check"

Before implementing any visual element, ask:

**"Does this have unnecessary straight lines or sharp corners?"**

If yes â†’ add curves

**Examples:**
- Button? â†’ Make it pill-shaped
- Card? â†’ 20px+ border radius
- Divider needed? â†’ Use gradient fade, not line
- Progress bar? â†’ Rounded ends
- Icon? â†’ Rounded style icons only

---

## Emotional Goals

When users open the app, they should feel:
- âœ… Calm and welcomed
- âœ… Capable and supported
- âœ… Like they're in a peaceful space
- âœ… Encouraged to check in

Never:
- âŒ Anxious or pressured
- âŒ Guilty about missed habits
- âŒ Overwhelmed by information
- âŒ Like they're being judged

---

## Technical Implementation Notes

### With Skia:
- Smooth gradients: `<LinearGradient>`
- Curved paths: `<Path>` with bezier curves
- Shadows: `<Shadow>` with soft blur radius
- Rounded corners: `<RRect>` not `<Rect>`

### General:
- Border radius: Minimum 16px, prefer 20-24px
- Box shadows: `0 4px 12px rgba(0,0,0,0.08)` (soft)
- Transitions: `ease-in-out` or custom cubic-bezier
- Never use: `linear` easing or sharp transitions

---

## Examples in Practice

### âœ… Good:
```
Habit card with:
- 24px border radius
- Soft drop shadow
- Rounded pill background for time
- Gentle gradient if needed
- Smooth fade animation on tap
```

### âŒ Bad:
```
Habit card with:
- Square corners
- Hard border line
- Sharp color transition
- Instant show/hide
- Geometric icon
```

---

## Summary

**The essence:** Everything flows. No hard edges. Calm and organic.

**The test:** If you showed this to someone, would they describe it as "peaceful" and "inviting"? 

**The mantra:** "Where can I add a curve instead of a line?"

This design language should guide every visual decision from the largest layout choices to the smallest icon details.