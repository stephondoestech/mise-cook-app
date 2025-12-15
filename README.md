# Mise Cook

**Mise Cook** is a mobile-first, multi-user cooking and recipe management application focused on ingredient readiness, structured recipe imports, and calm, guided cooking.
App framework and test suite scaffolding were generated with ChatGPT Codex support.

It is built around a simple philosophy:

> *Structure before heat.*

Mise Cook helps people cook confidently by organizing ingredients, recipes, and decisions **before** they start cooking.

---

## Why Mise Cook Exists

Most recipe apps fail in predictable ways:
- Ingredients are buried inside steps
- Recipe imports are messy or silently broken
- Pantry matching is rigid or unrealistic
- Nutrition data is all-or-nothing
- Cooking mode is an afterthought
- “AI” features hallucinate instead of helping

**Mise Cook is intentionally opinionated**:
- Ingredients are first-class and collected ahead of time
- Imports are assistive, not blindly automatic
- Pantry-based discovery reflects how people actually cook
- Nutrition is flexible and user-correctable
- Cooking mode is calm, focused, and mobile-first
- LLM assistance is bounded, explainable, and grounded in real data

---

## Core Product Principles

- **Ingredient-first design**  
  Ingredients always exist as a structured list. Steps may reference ingredients, but never define them.

- **Human-reviewed imports**  
  All imported recipes flow through a review and normalization step. Failures are visible and fixable.

- **Preparedness over perfection**  
  The goal is “can I cook this now?”, not theoretical accuracy.

- **Mobile-first cooking**  
  The cooking experience is optimized for one-hand use, large tap targets, and step focus.

- **Calm assistance**  
  The assistant supports the cook without inventing data or overriding user intent.

---

## Key Features (Planned)

### 🍳 Recipe Management
- Create, edit, and delete recipes
- Ingredient-first recipe structure
- Tags and collections for organization

### 🌐 Recipe Import
- Import recipes from URLs or pasted text
- Structured data extraction (schema.org when available)
- Mandatory import review and cleanup
- Manual correction for ingredients, steps, tags, and nutrition

### 🧂 Pantry Tracking
- Track which ingredients you have (“I have this”)
- Mark always-have items (e.g., salt, oil)
- Pantry is shared across a household/workspace

### 🔍 Recipe Matching
- Find recipes that match what you have
- Exclude spices from matching
- Rank results by closeness and missing items
- Filter by tags and calories per serving

### 🧠 Guided Cooking (Sous-Chef Mode)
- Step-by-step cooking guidance
- Prep checklists and timelines
- Ingredient substitutions
- Serving scaling
- Rescue help (too salty, missing ingredient, etc.)

### 🥗 Nutrition
- Scrape nutrition data when available
- Manually add or edit nutrition
- Calories per serving are sortable and filterable
- Nutrition source is always visible (scraped vs manual)

---

## Non-Goals (For Now)

To keep the product focused, the following are intentionally out of scope for the MVP:
- Pantry quantity tracking
- Automatic nutrition calculation from ingredients
- Shopping lists
- Meal planning calendars
- Social sharing or public recipe feeds

These may be explored later.

---

## High-Level Architecture (Planned)

- **Frontend:** Mobile-first web app (TypeScript)
- **Backend:** API-based architecture
- **Database:** Relational (ingredient normalization is critical)
- **Import Pipeline:** Background jobs with structured validation
- **Search:** Pantry-aware recipe matching
- **LLM Integration:** Bounded, recipe-aware assistant (no hallucinated data)

Implementation details will evolve, but the data model and principles are intentionally stable.

## Development Stack

- **Frontend:** Vite + React + TypeScript, TanStack Router/Query for routing/data, Radix primitives for accessibility, utility-first styling.
- **Backend:** Fastify (TypeScript) with Prisma ORM targeting Postgres; Zod for input validation.
- **Testing:** Vitest for unit/component/API tests; plan Playwright for end-to-end flows; Testing Library for UI.
- **Tooling:** Yarn workspaces (`frontend/`, `backend/`), ESLint + Prettier, tsx for backend dev server.

## Commands

- Install dependencies: `make install` (Yarn v1, frozen lockfile). Requires Node 22 (see `.nvmrc`).
- Frontend dev server: `make dev`
- Backend dev server: `make dev-api`
- Frontend + backend together: `make dev-all`
- Lint all packages: `make lint`
- Test all packages: `make test`
- Build all packages: `make build`

---

## Project Status

🚧 **Planning & Design Phase**

This repository currently focuses on:
- Product definition
- Data modeling
- UX flows
- Import strategy
- MVP scoping

Code scaffolding will begin once the core model and flows are finalized.

---

## Guiding Question

If you understand this question, you understand Mise Cook:

> *“What can I cook right now, and how do I do it calmly?”*

---

## License

TBD
