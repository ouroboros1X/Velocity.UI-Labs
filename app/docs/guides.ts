export const guides = [
 {id:"introduction",title:"Introduction",intro:"Velocity UI is a catalog of React examples and composable blocks.",sections:[
  ["Explore the library","Components and blocks have a live preview, source files and setup instructions. A family can contain several examples. Each example keeps its own source and route."],
  ["Choose your starting point","Use a component example for a single interaction. Use a block for a larger section such as a pricing table. The examples use sample content and do not provide application services."]]},
 {id:"installation",title:"Copy-paste setup",intro:"Install the dependencies listed on the example page and copy its source files into your project.",sections:[
  ["Project configuration","The examples use React, TypeScript and the @/ import alias pointing at the project root. For a TypeScript project, add a paths mapping of @/* to ./* in tsconfig.json and configure the same alias in your bundler."],
  ["Copy the files","Open Installation on an example page. Run its dependency command, then save each listed file at the displayed path. Preserve license comments and any accompanying notices. Import the usage example from a client component when it uses hooks or browser APIs."],
  ["Styles","Examples using Tailwind classes need Tailwind CSS 4 and the theme variables used by their primitives. Copy the relevant global styles and utility files from the listed source dependencies. HeroUI examples also require the styles package import described on their pages."]]},
 {id:"first-component",title:"Your first component",intro:"Start with a live example and adapt its copied source.",sections:[
  ["Copy and render","Open a component, choose its example and copy the Usage snippet. Follow Installation to copy the example and its imported local files. Render the snippet from a client component if the source uses state or event handlers."],
  ["Adapt content","Edit the copied example’s labels and data. Check the imported primitive’s signature before changing props. Test the interaction in your own application."]]},
 {id:"blocks",title:"Using a block",intro:"Blocks assemble UI into larger sections with sample data.",sections:[
  ["Integrate a section","Copy the block example and its listed dependencies. Its source shows the constituent components, fixture imports and variant values. Replace fixture content with your application data while retaining required fields."],
  ["Connect actions","Inspect each handler in the copied source. Wire navigation, form submissions and service calls to your application. Pricing displays do not process payments and authentication examples do not authenticate users."]]},
 {id:"styling",title:"Styling and themes",intro:"Styles are supplied by the copied source and its dependencies.",sections:[
  ["Tailwind and tokens","Tailwind utility classes live in the component files. The shadcn-style primitives use CSS variables such as --background, --foreground, --border and --ring. Supply those variables in your global stylesheet and include copied files in Tailwind scanning."],
  ["HeroUI","For HeroUI examples install @heroui/react@3.2.9 and @heroui/styles@3.2.9. Import @heroui/styles after Tailwind in the global stylesheet. Local kit examples also import their own kit.css where needed."],
  ["Dark mode","Apply the dark class to the document when using class-based dark variants. Check both themes after changing colors or tokens."]]},
 {id:"utilities",title:"Shared utilities",intro:"Local imports are part of the source you copy.",sections:[
  ["Class merging","The lib/utils.ts helper combines clsx and tailwind-merge through cn. Copy it when it appears in the file list and preserve its alias or update imports consistently."],
  ["Dependencies and assets","The installation list is derived from static imports. Browser APIs, remote images and environment-specific assets may require additional configuration. Inspect source references before deploying."]]},
 {id:"accessibility",title:"Accessibility",intro:"Review each example in the context of your application.",sections:[
  ["Labels and focus","Associate visible labels with inputs. Give icon-only controls accessible names. Check Tab order, focus visibility and Escape dismissal for overlays, and confirm focus returns to the trigger."],
  ["Motion and contrast","Check reduced-motion behavior for animated examples. Verify text contrast, zoom and screen-reader announcements in both themes. These examples have not been certified for accessibility compliance."]]},
 {id:"troubleshooting",title:"Troubleshooting",intro:"Common setup problems and where to check first.",sections:[
  ["Cannot resolve @/ imports","Confirm the alias points to the directory containing the copied files. Check filename casing and copy every listed local dependency."],
  ["Unstyled or clipped UI","Load the global Tailwind stylesheet and required theme variables. Check ancestor overflow and stacking contexts for overlays. Give charts and backgrounds a container with usable dimensions."],
  ["Server rendering errors","Keep components using hooks, events or browser APIs behind a client boundary. Check whether the source accesses window or document during rendering."]]},
 {id:"velocity-mcp",title:"Velocity MCP",intro:"Connect AI coding assistants directly to the canonical Velocity UI component and block registry.",sections:[
  ["Setup","Run node packages/velocity-mcp/src/index.js from the workspace root or configure @velocity-ui-labs/mcp in your MCP client (Cursor, Claude Desktop, Codex, or Antigravity) under mcpServers."],
  ["Available tools","Use search_components to filter by keyword, kind, or category; get_component for props and examples; list_categories for live counts; get_install_plan for npm and registry JSON resolution; and recommend_for_task to match UI requirements."],
  ["Canonical sync","The MCP server reads directly from the same canonical registry powering the website and npm package, exposing velocity://registry so AI assistants always see newly added components and blocks."]]}
]
