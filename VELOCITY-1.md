# Velocity-1

Velocity-1 is a collapsible group in the Velocity UI Components sidebar. Use /#components/velocity-1/generate or choose a tool below. The former standalone paths forward to their embedded equivalents.

## Reference inventory and implementation

Chrome encountered a verification challenge on the Coolors homepage, generator, trending palettes, contrast checker, gradient maker, image picker, visualizer and colors pages. The public [shortcut reference](https://coolors-help.zendesk.com/hc/en-us/articles/360010583000-Generator-Shortcut-Keys) documents generation, individual locks, saving, export and sidebar shortcuts. The [export guide](https://coolors-help.zendesk.com/hc/en-us/articles/360010581920-Export-a-palette) describes sharing by URL and downloading palettes. The remaining inventory comes from the brief. No restricted implementation, palette library or asset was imported. Live Coolors behavior, premium access and complete parity remain unverified.

| Path under /velocity-1 | Workflow | Implementation and access |
| --- | --- | --- |
| / and /generate | Shuffle with Space, lock, drag grips, edit swatches, favorite colors, undo and share | Studio, Motion, 16 OKLCH modes with Color.js sRGB gamut mapping. URLs encode colors only. |
| /explore | Filter by name, category, approximate color or size and open previews | 19 original base palettes plus light and dark extensions. No fabricated traffic rankings. |
| /collections | Save, tag, group, search, edit, duplicate and reopen | Browser local storage. Clearing site data removes projects. Folder names create collections on demand. |
| /color-picker, /converter, /colors/7665E8 | Enter CSS or numeric values, explore harmonies and copy results | Color.js, native picker and optional browser eyedropper. Names are descriptive. CMYK lacks ICC profiling. |
| /image-picker | Drop, paste or choose an image, cluster colors and reposition samples | Local Canvas, bounded RGB k-means and nearest sampled pixels. Image stays in memory. |
| /gradients | Edit position and alpha sliders, angle and type, reverse, animate, save and export | CSS and Canvas linear, radial and conic. No mesh editor. |
| /contrast | Compare foreground and background and test palette pairs | WCAG contrast for opaque colors, AA and AAA thresholds and black or white suggestion. |
| /simulation | Compare original palettes, sample UI and local images | Linear RGB Machado matrices at two severities plus grayscale. Approximate simulation only. |
| /visualizer and /design-system | Select a live example, edit roles, switch preview theme, inspect code | Reuses the 71 Velocity kit examples via lazy imports. Semantic overrides are shared between modes. Fixed artwork and third-party controls can retain intrinsic colors. Dedicated portfolio and native mobile layouts are absent. |
| /export | Select a file type and download | Browser Blob and Canvas. CSS, SCSS, two Tailwind forms, JSON, JS, TS, Tokens Studio style JSON, SVG, PNG, PDF, ASE and HEX/RGB/HSL/OKLCH lists. No direct Figma sync. |

## Architecture

- [Studio](app/velocity-1/studio.tsx) owns history, workspace state, shortcuts and palette editing. [Engine](app/velocity-1/engine.ts) contains the reusable color functions and semantic mapping. Color.js 0.5.2 is the only new direct dependency.
- [Tools](app/velocity-1/tools.tsx) provides Explore, Saved, Picker, Contrast and Visual. [Media](app/velocity-1/media.tsx) provides ImageTool and Gradient. [Exporter](app/velocity-1/exporter.tsx) creates downloads.
- Compatible Velocity UI previews expose Apply custom palette and Open in Velocity-1. Apply reads the most recently stored palette when the preview loads.
- Run `node test-colors.mjs` on Node 24 and `npm run typecheck`.

## Validation

Chrome visited the landing page and all 13 tool paths at desktop and 375px widths. It exercised locking, pointer rearrangement, regeneration, undo, redo, save, restore, theme switching, converter input, gradient reversal and adding stops, local image uploads, simulation, visualizer theme and cross-product palette application. Chrome downloaded all 16 formats. PDF inspection found one page, the five-color PNG was 1200 × 600, and the ASE names and RGB floats matched the HEX list. No reference-site parity, external design-tool import, physical touch device, or full accessibility certification is claimed. See [screenshots](review/velocity-1/).
