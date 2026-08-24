# PROJECT REQUIREMENTS

> **Status: historical.** This is the original planning brief, written before implementation. Several specifics here were not carried into the final build — most notably the magnifying-glass custom cursor, the contact-form handshake animation, and the "research board" visual direction for the Projects page. Where this document conflicts with the live site, the site is current; `src/index.css`'s `@theme` block and `README.md` describe what's actually implemented. Kept as-is for reference rather than rewritten, since it's a record of the original brief, not a spec of the current build.

## Portfolio Purpose

This portfolio is a UX/UI Designer portfolio designed to showcase:

- UX thinking
- Research process
- Problem solving
- Design decisions
- Final digital experiences

The portfolio should not only display finished designs.

It should communicate the journey from:

Research → Exploration → Design → Digital Experience

The website concept is:

**Inside the Designer's Workspace: From Paper to Digital**

---

# Core Design Rules

Every page must feel like part of the same product.

The website must maintain consistency in:

- Colour system
- Typography
- Spacing
- Components
- Animation style
- Interaction patterns
- Visual language

Do not create pages that feel separate.

---

# Design Philosophy

The website should combine:

Human creativity + Digital precision

The experience should feel:

- Calm
- Creative
- Professional
- Thoughtful
- Human-centred

---

# Technology Requirements

Framework:

- React
- Vite

Styling:

- Tailwind CSS

Animation:

- Framer Motion

Routing:

- React Router

Deployment:

- GitHub Pages

---

# Pages

The portfolio should contain:

1. Home
2. Projects
3. About
4. Contact

The Resume page should be removed.

Resume functionality should move into the About page.

---

# Home Page

## Purpose

Introduce the designer and communicate the portfolio concept immediately.

The user should understand:

"I am entering a UX designer's creative workspace."

---

## Hero Concept

Theme:

## Beginning of the Design Process

The hero represents the transition from paper ideas to digital experiences.

Main visual:

A centred laptop showing a wireframe-style interface.

The laptop represents:

- Digital outcome
- Product design
- Interface creation

Supporting elements may include:

- Research notes
- Sketches
- Wireframe details
- Design annotations

The visual should feel like:

A designer's workspace evolving into a digital product.

---

## Hero Requirements

Include:

- Designer introduction
- Clear UX/UI positioning
- Main call-to-action
- Project exploration CTA

The hero must have:

- Strong hierarchy
- Clear readability
- Minimal clutter

---

# Projects Page

## Purpose

Showcase projects through a UX process.

The page should communicate:

"Here is how I solve problems."

---

## Visual Direction

The projects page should feel inspired by:

- Research boards
- UX documentation
- Brainstorming
- Design exploration

Projects should not look like generic portfolio cards.

---

## Project Structure

Each project should communicate:

## 1. Problem

What needed to be solved?

## 2. Research

How was information gathered?

## 3. Exploration

How were ideas generated?

## 4. Design

How were solutions created?

## 5. Outcome

What was delivered?

---

# Case Study Pages

Case studies should visually transition:

Paper → Digital

Early sections:

- Research
- Notes
- User insights
- Sketches

Should feel more analogue.

Later sections:

- Wireframes
- Components
- Final UI

Should feel more digital.

---

# About Page

## Purpose

Introduce the designer behind the work.

The page should communicate:

Who I am.
How I think.
How I became a UX/UI designer.

---

## Visual Direction

The About page should feel like:

A UX journey map.

Inspired by:

- User flows
- Timelines
- Process diagrams

The user should understand:

Where I started → What I learned → Where I am going

---

## Required Content

Include:

- Personal introduction
- Design philosophy
- Skills
- Education
- Experience
- Resume download button

The resume should be downloadable from this page.

---

# Contact Page

## Purpose

Create an easy and welcoming way to start a conversation.

---

## Visual Direction

The contact page represents:

The beginning of collaboration.

The experience should feel:

- Friendly
- Professional
- Approachable

---

## Interaction

After successful form submission:

Include a subtle handshake animation.

The meaning:

"The collaboration journey begins."

The animation must be:

- Short
- Professional
- Accessible

---

# Signature Features

## Custom Cursor

Desktop only.

Concept:

Research magnifying glass cursor.

Meaning:

Curiosity and exploration.

Behaviour:

Default:
- Normal cursor

Research/project areas:
- Magnifying glass interaction

Clickable elements:
- Pointer cursor

Must not:

- Reduce accessibility
- Block interactions
- Affect performance

---

# Animation Requirements

Animations must have purpose.

Use animations for:

- Revealing information
- Showing relationships
- Providing feedback
- Improving navigation

Preferred:

- Fade transitions
- Smooth movement
- Gentle scaling
- Scroll reveals

Avoid:

- Excessive animations
- Long transitions
- Distracting movement

---

# Accessibility Requirements

The website must include:

- WCAG-friendly colour contrast
- Keyboard navigation
- Visible focus states
- Reduced motion support
- Responsive layouts
- Semantic HTML

---

# Responsive Requirements

The website must work consistently on:

- Desktop
- Tablet
- Mobile

Mobile should not feel like a separate website.

Maintain:

- Brand identity
- Hierarchy
- Usability
- Interaction quality

---

# Performance Requirements

Prioritise:

- Fast loading
- Optimised images
- Clean components
- Efficient animations

Avoid:

- Heavy effects
- Unnecessary libraries
- Large assets

---

# Implementation Rule

Do not redesign randomly.

Before implementing any change ask:

1. Does this support the Paper → Digital concept?
2. Does this improve UX?
3. Does this communicate my design process?
4. Does this maintain consistency?

If not, do not add it.