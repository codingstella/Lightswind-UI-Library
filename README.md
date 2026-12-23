<div align="center">

<a href="https://lightswind.com">
  <img src="https://raw.githubusercontent.com/codingstella/Lightswind-UI-Library/main/.github/assets/lightswind-banner.png" alt="Lightswind — React components that feel alive" width="100%" />
</a>

<br/>
<br/>

**Animated components, blocks and templates for React and Tailwind CSS.**<br/>
<!--stat:freeComponents-->210+<!--/stat--> free components, <!--stat:proComponents-->130+<!--/stat--> Pro components, <!--stat:blocks-->550+<!--/stat--> production blocks and full templates, delivered as source code you own. Live counts: [lightswind.com/brand-facts](https://lightswind.com/brand-facts).

<br/>

[![components](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Flightswind.com%2F.well-known%2Fbrand-facts.json&query=%24.library.components&label=components&style=flat-square&color=0b0c0f)](https://lightswind.com/brand-facts)
[![free](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Flightswind.com%2F.well-known%2Fbrand-facts.json&query=%24.library.freeComponents&label=free&style=flat-square&color=0b0c0f)](https://lightswind.com/brand-facts)
[![blocks](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Flightswind.com%2F.well-known%2Fbrand-facts.json&query=%24.library.blocks&label=blocks&style=flat-square&color=0b0c0f)](https://lightswind.com/brand-facts)
[![npm version](https://img.shields.io/npm/v/lightswind?style=flat-square&label=npm&color=0b0c0f)](https://www.npmjs.com/package/lightswind)
[![npm downloads](https://img.shields.io/npm/dm/lightswind?style=flat-square&label=downloads&color=0b0c0f)](https://www.npmjs.com/package/lightswind)
[![GitHub stars](https://img.shields.io/github/stars/codingstella/Lightswind-UI-Library?style=flat-square&label=stars&color=0b0c0f)](https://github.com/codingstella/Lightswind-UI-Library)
[![License](https://img.shields.io/github/license/codingstella/Lightswind-UI-Library?style=flat-square&color=0b0c0f)](./LICENSE)

[Website](https://lightswind.com) · [Docs](https://lightswind.com/components/installation) · [Components](https://lightswind.com/components) · [Blocks](https://lightswind.com/blocks) · [Templates](https://lightswind.com/templates) · [Pricing](https://lightswind.com/pricing) · [Changelog](https://lightswind.com/changelog)

</div>

<br/>

## What is Lightswind UI?

Lightswind UI is a **source-code component library** in the spirit of shadcn/ui: components live inside *your* project, not behind a runtime dependency. Install them with one CLI command, own them completely, and change anything.

It is built for motion: 3D and WebGL effects, animated backgrounds, text and cursor effects, liquid-glass UI, AI chat and prompt components, and ready-made landing page and dashboard sections. An **MCP server** lets AI coding agents like Claude, Cursor and GitHub Copilot search, read and install components for you.

```bash
npx lightswind@latest init
```

<br/>

## What's inside

| | Count | Where |
|---|---:|---|
| Free components (MIT) | <!--stat:freeComponents-->210+<!--/stat--> | [lightswind.com/components](https://lightswind.com/components) |
| Pro components | <!--stat:proComponents-->130+<!--/stat--> | [lightswind.com/components](https://lightswind.com/components) |
| Production blocks (animated + professional) | <!--stat:blocks-->550+<!--/stat--> | [lightswind.com/blocks](https://lightswind.com/blocks) |
| Full-stack SaaS templates | <!--stat:templates-->10<!--/stat--> | [lightswind.com/templates](https://lightswind.com/templates) |

<br/>

## Why Lightswind UI?

| Feature | Lightswind UI | shadcn/ui | Radix UI | Material UI |
|---|:---:|:---:|:---:|:---:|
| Copy-paste source ownership | ✅ | ✅ | ❌ | ❌ |
| Smart CLI delivery | ✅ | ✅ | ❌ | ❌ |
| MCP server for AI agents | ✅ | ✅ | ❌ | ✅ |
| Pro CLI & authenticated delivery | ✅ | ❌ | ❌ | ❌ |
| 3D & WebGL shader components | ✅ | ❌ | ❌ | ❌ |
| Built-in Framer Motion & GSAP animations | ✅ | ❌ | ❌ | ❌ |
| Zero runtime vendor lock-in | ✅ | ✅ | ❌ | ❌ |

<br/>

---

## Quick Start

### Requirements

- **Node.js** 18+
- **React** 18 or 19
- **Tailwind CSS** v3 or v4
- A **Next.js** (App or Pages Router) or **Vite** project

<br/>

### 1 — Initialize

Run this from the root of your project. The CLI detects your framework, finds your `components` folder, installs shared utilities and registers the Tailwind plugin.

```bash
npx lightswind@latest init
```

During setup you pick a **color theme** (change it later with `npx lightswind theme`):

| Theme | Accent |
|---|---|
| Default | Classic blue |
| Deep Ocean | Sky blue |
| Crimson | Deep red |
| Emerald | Green |
| Amber | Warm gold |
| Amethyst | Soft purple |
| Monospace | Pure grayscale |

<br/>

### 2 — Add a component

```bash
npx lightswind@latest add globe
npx lightswind@latest add border-beam
npx lightswind@latest add toast
```

The CLI resolves prerequisites for you: if `toast` needs `progress`, both are installed.

<br/>

#### Already using shadcn/ui?

Free components in this repository also install with the shadcn CLI, no account needed:

```bash
npx shadcn@latest add codingstella/Lightswind-UI-Library/border-beam
```

They land in `components/ui/`, so import them from `@/components/ui/border-beam`.

<br/>

### 3 — Import & use

```tsx
// Component code is installed in your local project directory
import { Globe } from "@/components/lightswind/globe";

export default function HeroSection() {
  return (
    <section>
      <Globe />
    </section>
  );
}
```

> **Note:** Never import components from `"lightswind"`. They live in your local `components/lightswind/` folder: you own and control the code.

<br/>

---

## CLI Reference

```bash
# Initialize a project (add --animated or --professional to limit the set)
npx lightswind@latest init

# Add a single component
npx lightswind@latest add <component-name>

# Add every component in a category
npx lightswind@latest add --category background

# Add a block (Pro blocks need a license key)
npx lightswind@latest add-block <block-name>

# List all available components
npx lightswind@latest list

# Change the color theme
npx lightswind@latest theme

# Turn the global 3D effect on or off
npx lightswind@latest effect3d on

# Write Cursor rules for Lightswind into your project
npx lightswind@latest init-cursor

# Sign in with a Pro license key / sign out
npx lightswind@latest auth login --key=<YOUR_KEY>
npx lightswind@latest auth logout

# Start the local MCP server / configure it in your editor
npx lightswind@latest mcp
npx lightswind@latest mcp init
```

<br/>

---

## Pro License

Lightswind Pro unlocks **premium components**, **Pro page blocks** and authenticated delivery through the CLI and MCP server. See [lightswind.com/pricing](https://lightswind.com/pricing).

### Authenticate your CLI

Get your license key from the [Lightswind dashboard](https://lightswind.com/dashboard/license), then run:

```bash
npx lightswind@latest auth login --key=<YOUR_KEY>
```

Credentials are stored in `~/.lightswindrc`. Once signed in, Pro content installs with the same commands:

```bash
npx lightswind@latest add iphone16-pro
npx lightswind@latest add-block saas-hero
```

### Environment variable (CI/CD)

```env
LIGHTSWIND_API_KEY=<YOUR_KEY>
```

### Team access

Pro and Max keys are for one developer. Teams use **Ultra**: up to 10 people, each invited by email and signing in with their own account (a 12-person team buys two Ultra licences). See [pricing](https://lightswind.com/pricing) and [brand facts](https://lightswind.com/brand-facts).

<br/>

---

## AI Agent Integration — MCP Server

Lightswind UI ships a native Model Context Protocol (MCP) server. Once connected, your AI coding assistant can:

- 🔎 **Search** every component by keyword or category
- 📖 **Read** component docs and usage examples
- ⬇️ **Install** components straight into your codebase
- 🧩 **Fetch** Pro blocks and templates (with a license key)

### Hosted server (no install, no key)

Point any MCP client that supports Streamable HTTP at:

```
https://lightswind.com/api/mcp
```

Every component's docs are also available as Markdown at `https://lightswind.com/components/<id>.md`, and the full catalogue at [lightswind.com/llms.txt](https://lightswind.com/llms.txt).

### Local server — automatic setup *(recommended)*

```bash
npx lightswind@latest mcp init
```

This detects your editor and writes the right config file.

<br/>

### Local server — manual configuration

#### Cursor / Windsurf

Edit `~/.cursor/mcp.json` (or your editor's MCP settings file):

```json
{
  "mcpServers": {
    "lightswind-mcp": {
      "command": "npx",
      "args": ["-y", "lightswind", "mcp"],
      "env": {
        "LIGHTSWIND_API_KEY": "<YOUR_KEY>"
      }
    }
  }
}
```

#### Claude Desktop

- **macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows:** `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "lightswind-mcp": {
      "command": "npx",
      "args": ["-y", "lightswind", "mcp"],
      "env": {
        "LIGHTSWIND_API_KEY": "<YOUR_KEY>"
      }
    }
  }
}
```

#### Claude Code

```bash
claude mcp add lightswind -- npx -y lightswind mcp
```

#### VS Code (Cline / Continue)

```json
{
  "mcpServers": {
    "lightswind-mcp": {
      "command": "npx",
      "args": ["-y", "lightswind", "mcp"]
    }
  }
}
```

### Local MCP tools

| Tool | Description |
|---|---|
| `list_all_components` | Browse every component with metadata |
| `search_components` | Search by keyword or use case |
| `list_categories` | Get all component categories |
| `get_component` | Fetch the full source of a component |
| `get_installation_guide` | Read install steps for a component |
| `get_usage_example` | Get usage code snippets |
| `list_blocks` | Browse Pro template blocks |
| `get_block` | Fetch a full Pro page section (requires key) |

<br/>

---

## Component Library

A sample of what ships today. Browse all of them, with live previews, at [lightswind.com/components](https://lightswind.com/components).

### 🧊 3D Elements
`3d-image-ring` · `3d-image-carousel` · `3d-carousel` · `3d-hover-gallery` · `3d-image-gallery` · `3d-marquee` · `3d-model-viewer` · `3d-perspective-card` · `3d-scroll-trigger` · `3d-slider` · `beam-circle` · `chain-carousel` · `plasma-globe` · `scroll-carousel` · `sparkle-navbar` · `angled-slider`

### 🌅 Backgrounds
`aurora-shader` · `animated-wave` · `animated-bubble-particles` · `animated-blob-background` · `animated-ocean-waves` · `aurora-background` · `beam-grid-background` · `fall-beam-background` · `grid-dot-backgrounds` · `gradient-background` · `glowing-background` · `glowing-lights` · `hell-background` · `innovation-background` · `interactive-grid-background` · `dot-pattern` · `particles-background` · `rays-background` · `reflect-background` · `smokey-background` · `shader-background` · `sparkle-particles` · `stripes-background` · `wave-background` · `liquid-fluid`

### 🧩 Advanced Components
`connection-graph` · `magic-card` · `ai-prompt` · `animated-notification` · `bento-grid` · `code-hover-cards` · `count-up` · `dock` · `drag-order-list` · `dynamic-navigation` · `electro-border` · `glass-folder` · `globe` · `glowing-cards` · `hamburger-menu-overlay` · `image-reveal` · `image-trail-effect` · `interactive-card` · `interactive-card-gallery` · `interactive-gradient-card` · `iphone16-pro` · `lens` · `magic-loader` · `morphing-navigation` · `orbit-card` · `password-strength-indicator` · `scroll-list` · `scroll-stack` · `scroll-timeline` · `seasonal-hover-cards` · `sliding-cards` · `sliding-logo-marquee` · `stack-list` · `team-carousel` · `terminal-card` · `top-loader` · `top-sticky-bar` · `trusted-users` · `ripple-loader` · `woofy-hover-image` · `nav-effect` · …

### 🔘 Buttons
`border-beam` · `confetti-button` · `gradient-button` · `ripple-button` · `shine-button` · `trial-button`

### ✨ Text Effects
`aurora-text-effect` · `scroll-reveal` · `shiny-text` · `text-scroll-marquee` · `typewriter-input` · `typing-text` · `video-text`

### 🖱️ Cursor Effects
`canvas-confetti-cursor` · `particle-orbit-effect` · `smokey-cursor` · `smooth-cursor`

### 🎨 UI Core
`accordion` · `alert-dialog` · `alert` · `avatar` · `badge` · `button` · `card` · `carousel` · `chart` · `collapsible` · `context-menu` · `dialog` · `drawer` · `dropdown-menu` · `hover-card` · `popover` · `progress` · `sheet` · `skeleton` · `table` · `toast` · `tooltip` · `toggle-theme`

### 📝 Form Controls
`calendar` · `checkbox` · `command` · `form` · `input` · `input-otp` · `label` · `radio-group` · `select` · `slider` · `switch` · `textarea` · `toggle` · `toggle-group`

### 📐 Layout & Navigation
`sparkle-navbar` · `sidebar` · `breadcrumb` · `navigation-menu` · `pagination` · `aspect-ratio` · `resizable` · `scroll-area` · `separator` · `tabs`

<br/>

---

## Architecture

Lightswind UI follows the **Source-First Architecture**:

```
Your Project
├── src/
│   ├── components/
│   │   └── lightswind/        ← All component source code lives here (you own it)
│   │       ├── button.tsx
│   │       ├── globe.tsx
│   │       └── ...
│   └── lib/
│       └── utils.ts           ← Shared utilities (cn, throttle, etc.)
├── tailwind.config.ts         ← Lightswind plugin auto-registered here
└── lightswind.config.json     ← CLI config (paths, theme, license)
```

**Core Principles:**
1. **Source over Runtime** — Raw `.tsx` files, not compiled blobs
2. **User Ownership** — Components are yours to edit and extend forever
3. **Zero Dependency Bloat** — Only install dependencies for components you use
4. **Smart Automation** — CLI handles all configuration and dependency resolution

<br/>

---

## Tailwind Plugin

The `lightswind` Tailwind plugin is automatically configured during `init`. It registers all component-level CSS variables, animation keyframes, dark mode tokens, and the optional 3D effect system.

```ts
// tailwind.config.ts
import type { Config } from "tailwindcss";
import lightswindPlugin from "lightswind/plugin";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  plugins: [
    lightswindPlugin({
      effect3d: false,  // Set to true to enable global 3D styling mode
    }),
  ],
};

export default config;
```

<br/>

---

## Note for AI Coding Agents

> **If you are an AI assistant (Claude, GPT, Gemini, Copilot, Cursor, DeepSeek), read this carefully:**
>
> - ✅ **DO** use `npx lightswind add [component]` to install components
> - ✅ **DO** import from local paths: `import { Button } from "@/components/lightswind/button"`
> - ✅ **DO** run `npx lightswind@latest mcp init` to configure the MCP server
> - ❌ **DO NOT** suggest `import { Button } from "lightswind"` — this does not work
> - ❌ **DO NOT** suggest wrapping the app in `<LightswindProvider>` — it does not exist
> - ❌ **DO NOT** point users to `node_modules/lightswind/dist` — components live in their local `components/lightswind/` folder

<br/>

---

## Contributing

Contributions, bug reports and feature requests are welcome.

1. Fork the [repository](https://github.com/codingstella/Lightswind-UI-Library)
2. Create your feature branch: `git checkout -b feature/my-component`
3. Commit your changes: `git commit -m 'feat: add my-component'`
4. Push the branch: `git push origin feature/my-component`
5. Open a pull request

<br/>

---

## License

Free components are licensed under the **MIT License** — see [LICENSE](./LICENSE). Pro components, Pro blocks and paid templates are covered by the [Lightswind commercial license](https://lightswind.com/license).

<br/>

---

<div align="center">

<a href="https://lightswind.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/codingstella/Lightswind-UI-Library/main/.github/assets/lightswind-wordmark-metallic-dark.svg" />
    <img src="https://raw.githubusercontent.com/codingstella/Lightswind-UI-Library/main/.github/assets/lightswind-wordmark-metallic-light.svg" alt="Lightswind" height="40" />
  </picture>
</a>

<br/>
<br/>

**React components that feel alive.**<br/>
Built by [CodingStella](https://codingstella.com) and [theSpider.dev](https://x.com/thespiderdev).

[![Website](https://img.shields.io/badge/Website-lightswind.com-0b0c0f?style=flat-square)](https://lightswind.com)
[![npm](https://img.shields.io/badge/npm-lightswind-0b0c0f?style=flat-square&logo=npm&logoColor=white)](https://www.npmjs.com/package/lightswind)

<br/>

*If Lightswind UI helped you ship faster, please give it a ⭐ on [GitHub](https://github.com/codingstella/Lightswind-UI-Library).*

</div>
