# Multi-Stack Production Checklist

A reusable visual checklist system for production-hardening any software project.

Designed for AI-assisted development, vibe coding, and production engineering.

---

## Project Structure

```
project/
│
├── index.html          ← Main entry point (Tailwind via CDN)
├── styles/
│   └── main.css        ← Custom CSS overrides
├── assets/             ← Static assets (icons, images)
├── data/               ← Template definitions (one file per stack)
│   ├── colors.js       ← Color scheme configuration
│   ├── nextjs.js       ← Next.js production checklist
│   ├── react.js        ← React production checklist
│   └── templates.js    ← Template registry (imports all templates)
├── js/                 ← Application modules
│   ├── store.js        ← localStorage persistence + project CRUD
│   ├── renderer.js     ← Card & section HTML rendering
│   ├── ui.js           ← UI components (modal, project bar)
│   └── main.js         ← Entry point (wires modules together)
└── Readme.md
```

## How to Add a New Template

1. Create a file in `data/` (e.g. `vue.js`):

```js
const TEMPLATE_VUE = {
  name: "Vue",
  description: "Production checklist for Vue applications",
  sections: [
    {
      title: "1. Project Foundation",
      color: "zinc",
      items: ["Item 1", "Item 2"]
    }
    // ...
  ]
};
```

2. Register it in `data/templates.js`:

```js
const TEMPLATES = { nextjs: TEMPLATE_NEXTJS, react: TEMPLATE_REACT, vue: TEMPLATE_VUE };
```

3. Add the script tag in `index.html` (before `templates.js`):

```html
<script src="./data/vue.js"></script>
```

No other changes needed — the project selector, modal, and persistence work automatically.

## Available Templates

- Next.js
- React

## How It Works

- Each project is stored in `localStorage` with its own checklist state
- Switch between projects via the dropdown
- Create new projects from any template
- Checkbox and section states persist automatically
- Delete projects when they're no longer needed

## Stack

- HTML
- Tailwind CSS (via CDN)
- Vanilla JavaScript (modular, no build tools)
