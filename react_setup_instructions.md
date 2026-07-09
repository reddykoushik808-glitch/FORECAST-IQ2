# React + TypeScript + Tailwind CSS + shadcn CLI Setup Guide

This guide describes how to configure a React project structure supporting TypeScript, Tailwind CSS, and shadcn components.

---

## 1. Setting Up the Project

If you are initializing a new project from scratch, use Vite with TypeScript support:

```bash
# Create a new Vite app in the current directory with the React + TypeScript template
npx -y create-vite@latest ./ --template react-ts
```

Next, install the project dependencies:
```bash
npm install
```

---

## 2. Installing Tailwind CSS

Install Tailwind CSS and its peer dependencies via npm, then initialize the configuration file:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Configure Tailwind Paths
Update your `tailwind.config.js` to template paths:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Add the Tailwind directives to your main CSS file (e.g., `src/index.css` or `src/globals.css`):

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## 3. Configuring shadcn CLI

The shadcn CLI configures your Tailwind CSS styles and utilities for ready-made accessible components.

Initialize shadcn by running:

```bash
npx shadcn@latest init
```

### Recommended Answers for Setup Prompts:
- **Style**: Default
- **Base Color**: Neutral
- **CSS Variable support**: Yes
- **Tailwind Config Path**: `tailwind.config.js`
- **Globals CSS Path**: `src/index.css` (or `src/app/globals.css`)
- **CSS Variables Name**: `globals`
- **Tailwind CSS Prefix**: (Leave blank)
- **Components Alias**: `@/components`
- **Utils Alias**: `@/lib/utils`
- **React Server Components support**: Yes/No (depending on Next.js/Vite; select No for Vite)

---

## 4. Why the Default Path `/components/ui` is Important

When you initialize shadcn, it defines a directory schema in `components.json` for components and utility helpers (typically under `@/components/ui` mapped to `src/components/ui` or `components/ui`).

### Core Reasons to Keep this Path Structure:
1. **Automation & CLI Compatibility**: When running `npx shadcn@latest add button`, the CLI automatically writes files to `/components/ui` based on the configuration inside `components.json`. If this folder is missing or relocated without updating `components.json`, shadcn commands will fail or write to redundant paths.
2. **Unified Alias Configuration**: TypeScript paths (in `tsconfig.json`) are pre-configured to resolve `@/components/ui/*`. Using standard paths ensures that code snippets from shadcn's registry and online builders (such as `21st.dev`) work out-of-the-box without manual imports refactoring.
3. **Encapsulation of Core Primitives**: By separating core UI primitives (like buttons, dialogs, canvas inputs) under `/ui` from application-specific feature components (like `/navbar`, `/sidebar`, `/charts`), you maintain a clean separation of concerns.

---

## 5. Adding the Vaporize Text Effect component

Since you have copy-pasted `vapour-text-effect.tsx` into `/components/ui/`, ensure your TypeScript configuration in `tsconfig.json` or `tsconfig.app.json` has paths mapping enabled so imports work correctly:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```
