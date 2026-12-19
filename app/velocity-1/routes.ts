export const base = "#components/velocity-1/"
export const pages = [
  "generate",
  "explore",
  "collections",
  "colors",
  "color-picker",
  "converter",
  "image-picker",
  "gradients",
  "contrast",
  "simulation",
  "visualizer",
  "design-system",
  "export",
]
export const title = (x:string)=>({generate:"Palette generator",explore:"Explore palettes",colors:"Color details",simulation:"Vision simulator",contrast:"Contrast checker", "image-picker":"Image picker","color-picker":"Color picker","design-system":"Design system"} as Record<string,string>)[x] || x.charAt(0).toUpperCase()+x.slice(1)
