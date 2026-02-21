# Osmosis Design System

A React component library extracted from the Osmosis/Splicetable project. Includes 11 UI components with design tokens, dark mode support, and the Alpha Lyrae font.

## Components

- **Button** — 3-layer elevated button with icon support
- **Control** — Labeled wrapper with bracket decorations
- **Divider** — Horizontal section separator
- **ImageReplacer** — Image picker with thumbnail and reset
- **Knob** — Circular drag-to-adjust control
- **Navbar** — Top navigation bar with theme toggle
- **SectionTitle** — Collapsible section header
- **SegmentedControl** — Radio-style segment picker
- **Select** — Native select with custom chrome
- **Slider** — Range input with optional text field
- **TextField** — Text input with icons and validation

## Usage

### With a bundler (ES module)

```js
import { Button, Knob, Slider } from 'osmosis-ds';
import 'osmosis-ds/style.css';
```

### Via CDN (UMD)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/USER/osmosis-ds@v1.0.0/dist/style.css">
<script src="https://cdn.jsdelivr.net/gh/USER/osmosis-ds@v1.0.0/dist/osmosis-ds.umd.js"></script>
<script>
  const { Button, Knob, Slider } = OsmosisDS;
</script>
```

## Development

```bash
npm install
npm run build
```

## License

Internal — Shopify
