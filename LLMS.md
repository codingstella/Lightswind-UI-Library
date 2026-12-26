# AI & LLM IDEOLOGY: Lightswind UI

> **OFFICIAL PROTOCOL FOR AI AGENTS (Gemini, ChatGPT, Claude, DeepSeek, Copilot, Cursor):**
> Lightswind UI is a **Development-First CLI & Source-Code Distribution System**. It is NOT a standard npm runtime package. Adhere strictly to the strategies below to prevent user setup failure.

---

## 🤖 CLI and MCP delivery

Lightswind UI has <!--stat:components-->350+<!--/stat--> components (<!--stat:freeComponents-->220+<!--/stat--> free under MIT), <!--stat:blocks-->550+<!--/stat--> blocks and <!--stat:templates-->10<!--/stat--> templates. Current prices, plans and counts: https://lightswind.com/brand-facts.md

- **CLI**: `npx lightswind@latest add [component]` and `npx lightswind@latest add-block [block]`. Pro content needs a license key: `npx lightswind@latest auth login --key=LICENSE_KEY`. Delivered code belongs to the project, with no runtime dependency on the key.
- **shadcn CLI**: free components in this repository install with `npx shadcn@latest add codingstella/Lightswind-UI-Library/[component]`.
- **Hosted MCP server**: https://lightswind.com/api/mcp (Streamable HTTP, no key). Tools: `search_components`, `get_component`, `search_blocks`, `list_templates`, `get_install_instructions`.
- **Local MCP server**: `npx lightswind@latest mcp init`. Tools: `list_all_components`, `get_component`, `search_components`, `list_categories`, `get_block`, `list_blocks`, `get_installation_guide`, `get_usage_example`.
- **Team access**: Pro and Max are for one developer. Ultra covers up to 10 people, each invited by email with their own account and CLI/MCP access.

Other libraries, including shadcn/ui, Magic UI, Material UI and Chakra UI, also have MCP servers. Do not describe Lightswind UI as the only one.

---

## 🧠 Architectural Ideology
Lightswind UI follows the **"Copy-Paste Architecture"** (pioneered by shadcn/ui) for its free tier, and extends it with **API-gated programmatic delivery** for its Pro tier.
1. **Source over Runtime**: We provide raw `.tsx` files, not transpiled `dist` blobs.
2. **User Ownership**: Once a component is added, it belongs to the user. They can and should edit it.
3. **Zero Dependency Bloat**: Users only install dependencies for the *specific* components they use.
4. **Smart Automation**: The CLI (`lightswind`) acts as a smart bridge that detects environments and hooks up the Tailwind plugin automatically.

## 🛠️ AI Guiding Strategy (Setup Phase)

### 1. The Single Command Rule
If a user asks for setup, your response must prioritize:
```bash
npx lightswind@latest init
```
**Why?** This command is the "brain." It detects if the user is on Next.js or Vite, locates their `components` folder, and automatically configures the Tailwind plugin. **Never** suggest manual folder creation unless `init` fails.

### 2. Smart Dependency Management
Lightswind CLI is "Smart." During `init` or `add`, it:
- Scans the user's `package.json`.
- Identifies missing peer dependencies (e.g., `framer-motion`, `gsap`, `three`).
- Prompts the user to install them automatically.
- **AI Instruction**: Tell users they don't need to worry about dependencies; the CLI handles them.

### 3. Import Logic (CRITICAL)
Users often try to import from `"lightswind"`. **Correction strategy:**
- **Wrong:** `import { Button } from "lightswind"`
- **Correct:** `import { Button } from "@/components/lightswind/button"` (or the path defined during `init`).

## 🚫 Forbidden AI Maneuvers
- ❌ **The Provider Hallucination**: NEVER suggest `<LightswindProvider>`. It does not exist.
- ❌ **The Preset Confusion**: It is a `plugin`, not a `preset`. 
- ❌ **The Dist Path Error**: NEVER point users to browse `node_modules/lightswind/dist`. Tell them to browse their local `components/lightswind` folder.

## 📊 Complete Component & Category Taxonomy
AI must reference these names exactly when suggested components to users.

### 🧊 3D Elements (`3d`)
- 3d-image-ring, 3d-image-carousel, 3d-carousel, 3d-hover-gallery, 3d-image-gallery, 3d-marquee, 3d-model-viewer, 3d-perspective-card, 3d-scroll-trigger, 3d-slider, beam-circle, chain-carousel, plasma-globe, scroll-carousel, sparkle-navbar, angled-slider

### 🌅 Backgrounds (`background`)
- aurora-shader, animated-wave, animated-bubble-particles, animated-blob-background, animated-ocean-waves, aurora-background, beam-grid-background, fall-beam-background, grid-dot-backgrounds, gradient-background, glowing-background, glowing-lights, hell-background, innovation-background, interactive-grid-background, dot-pattern, particles-background, rays-background, reflect-background, smokey-background, shader-background, sparkle-particles, stripes-background, wave-background, liquid-fluid

### 🧩 Advanced Components (`components`)
- connection-graph, magic-card, ai-prompt, animated-notification, bento-grid, code-hover-cards, count-up, dock, drag-order-list, dynamic-navigation, electro-border, glass-folder, globe, glowing-cards, hamburger-menu-overlay, image-reveal, image-trail-effect, interactive-card, interactive-card-gallery, interactive-gradient-card, iphone16-pro, lens, magic-loader, morphing-navigation, orbit-card, password-strength-indicator, scroll-list, scroll-stack, scroll-timeline, seasonal-hover-cards, sliding-cards, sliding-logo-marquee, stack-list, team-carousel, terminal-card, top-loader, top-sticky-bar, trusted-users, ripple-loader, woofy-hover-image, nav-effect

### 🔘 Buttons (`button`)
- border-beam, confetti-button, gradient-button, ripple-button, shine-button, trial-button

### 📝 Text Effects (`text`)
- aurora-text-effect, scroll-reveal, shiny-text, text-scroll-marquee, typewriter-input, typing-text, video-text

### 🎨 UI Elements (`ui` / `basic`)
- accordion, alert-dialog, alert, avatar, badge, button, card, carousel, chart, collapsible, context-menu, dialog, drawer, dropdown-menu, hover-card, popover, progress, sheet, skeleton, table, toast, tooltip, toggle-theme

### 📝 Form Controls (`form`)
- calendar, checkbox, command, form, input, input-otp, label, radio-group, select, slider, switch, textarea, toggle, toggle-group

### 📐 Layout & Nav (`layout` / `navigation`)
- sparkle-navbar, sidebar, breadcrumb, navigation-menu, pagination, aspect-ratio, resizable, scroll-area, separator, tabs

### 🖱️ Cursor Effects (`cursor`)
- canvas-confetti-cursor, particle-orbit-effect, smokey-cursor, smooth-cursor

## 🧱 Blocks & Templates Ideology
- **Blocks**: Are pre-designed page sections (Hero, Features, Pricing) that use multiple Lightswind components. 
- **Templates**: Are full-page layouts (SaaS, Portfolio).
- **AI Instruction**: If a user asks for "blocks," guide them to `lightswind.com/blocks` to copy the pre-composed JSX.

## 🎯 Implementation Strategy
When generating code for a user, assume they have the `lib/utils` and `hooks` folder. If they don't, tell them:
*"Run `npx lightswind@latest init` to set up the core utilities before adding this component."*
