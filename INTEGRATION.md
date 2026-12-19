# Velocity UI integration review

## Catalog decisions

[Audit data](content/integration-audit.json) records 187 decisions from the public React catalogs. These include [73 HeroUI components](https://heroui.com/en/docs/react/components/button), [75 Pro components](https://heroui.pro/components), [34 legacy block categories](https://v2.heroui.pro/components) and [five Pro templates](https://heroui.pro/docs/react/templates). The 233 visible example names nested under legacy categories are excluded from the 187 total.

| Decision | Count | Result |
| --- | ---: | --- |
| Duplicate | 124 | 107 mapped to earlier examples. Another 17 share a new implementation, including the four editable cell controls in the grid. |
| New | 49 | 31 component families and 18 blocks |
| Variant | 11 | Checklist, segmented choice, date segments, date interval, calendar range, circular progress, trend chip, filterable list, removable chip, foil card and scroll edge shadows |
| Upgrade | 3 | Local file drop, editable grid and release timeline added as options in existing families. Prior examples remain available. |

Eight additional original blocks cover booking, team permissions, profile, subscription, notifications, onboarding, workspace navigation and shopping bag. The audit links them under relatedWorkflows. These bring the new block count to **26** and the total additions to **71**. The gallery now has **227 component families and 137 block families**. There are **308 local examples** plus **114 external Aceternity references** grouped into those families.

A duplicate means the gallery covers the same task. For example, the existing animated switch retains its motion and keyboard behavior. A single grid demonstrates select, color, range and boolean cells in context. The date interval and calendar range remain separate options because users interact with fields and calendar days differently. Family matches do not imply identical APIs, equal accessibility, or a reproduction of every visual style. Legacy comparisons are by category. Private implementations and APIs were unavailable for review.

## Implementation

- [Extension metadata](content/extensions.json), [catalog](app/catalog.ts), [lazy imports](app/extensions.ts) and [example sources](components/velocity/kit/) connect the search, saved list, categories, variants and previews.
- [Homepage](app/home.tsx), [collection](app/collection.tsx), [assembly](app/assembly.tsx) and [styles](app/studio.css) bring real controls into the opening composition. Change the festival pass finish, day and guest count, pause motion, or switch among five working block previews. The pass animation pauses offscreen.
- [Browser](app/page.tsx), [gallery CSS](app/gallery.css), [preview](app/preview.tsx), [demo](app/demo/page.tsx) and [iframe](app/viewport.tsx) handle navigation, filtered browsing and isolated theme previews.
- [Guide](app/guide.tsx), [code panel](app/code-panel.tsx), [example builder](build-examples.mjs) and [manifest builder](build-library.mjs) supply local files, dependency commands and usage guidance under public/examples. Edit the accessible name of an addition to update the preview and usage snippet. The public npm registry is unchanged.
- [Package manifest](package.json) and lockfile add @heroui/react and @heroui/styles 3.2.9. Twenty examples use the React package. The build explicitly declares @tailwindcss/node 4.3.3 to compile the isolated theme. [Verification](verify.mjs) checks source copies, audit coverage and registry integrity.

## Source boundaries

[HeroUI 3.2.9](https://github.com/heroui-inc/heroui/blob/v3.2.9/LICENSE) is Apache-2.0. The [license](licenses/heroui.txt) is also served with examples. Under the [Pro terms](https://heroui.pro/terms) and [legacy license](https://v2.heroui.pro/license), this project treats all 114 commercial catalog entries as restricted for source reuse, including legacy categories containing free previews. The license field is independent of the functional decision. The project uses public names and general workflows, with original alternatives and no commercial code or assets.

## Scope

Examples use local state and sample data. Billing, checkout, authentication, email and AI interfaces require an application's own services. Microphone and speech features require browser support and permission. External references link to their authors for implementation and usage terms. Component guides cover the examples and their exposed props. They are not exhaustive upstream API references.

## Validation

- npm test and npm run build passed. The production server rendered all 71 additions in Chrome at 860 and 360 px. The layout check flagged no horizontal overflow or runtime errors. Keyboard smoke checks exercised available controls. These checks do not cover every interaction state.
- Reviewed the [desktop](review/integration/1440.jpg), [tablet](review/integration/768.jpg), [mobile](review/integration/390.jpg) and [light](review/integration/light.jpg) homepages, [block switcher](review/integration/shelf1440.jpg), [component browser](review/integration/library.jpg) and [all additions](review/integration/examples.jpg).
- Tested pass controls, block selection, product selection, theme changes, preview themes, keyboard search, bookmarks, mobile category navigation, variant switching, fullscreen, the color popover, usage updates, source selection and clipboard actions. No console errors appeared in these flows.
- At 320 px and double pixel density the pass animation was disabled with reduced motion enabled. Chrome's simulated microphone passed start and stop checks. Manual note entry worked. Physical microphone input, speech recognition, other browsers and formal accessibility conformance remain unverified.

## Guide and performance follow-up

The second browser review of the public HeroUI and HeroUI Pro component indexes found no additional React component links. The catalog totals above are unchanged.

- [Block builder](build-blocks.mjs) extracts each of the 111 original block demos with its fixtures and helper functions. The [block loader](app/block.tsx) uses the generated [lazy imports](app/block-imports.ts). The files in [examples](components/blocks/examples/) are generated from the four existing demo modules. Edit the original modules and run `npm test` to regenerate.
- Each local guide uses the same import as its preview, including 17 named exports. Changing an original block's variant updates its usage snippet. The install guide preserves the npm alias for react-resizable-panels.
- The color area, field, picker and hue slider accept initialColor. The meter, circular progress, number field, animated number and stepper accept initialValue. The preview toolbar, fullscreen view and usage snippet share the applied value.
- The automated checks validate the export names of 308 guides and compare 558 downloadable files against the project sources. These checks do not install the examples into a separate consumer project.
- Production Chrome checks passed for the 111 original block previews and all 71 additions. The nine starting values reached the preview URLs and usage snippets. The [meter preview](review/integration/controls.jpg), fullscreen meter and [guide](review/integration/usage.jpg) matched at 12%. Selecting the Hatched area chart updated the variant in its usage snippet. The final homepage run at 1440, 768 and 390 px reported no console errors.
