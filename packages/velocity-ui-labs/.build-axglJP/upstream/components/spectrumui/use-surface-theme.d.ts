/**
 * Spectrum UI — useSurfaceTheme
 *
 * Resolves "auto" to "dark" or "light" by reading a `.dark`/`.light` class on
 * <html> first (shadcn / next-themes convention) and falling back to the OS
 * preference, updating live on either change. metal-fx and border-beam only
 * know about the OS preference, so their wrappers use this to follow the app's
 * own theme toggle.
 */
export type SurfaceTheme = 'auto' | 'dark' | 'light';
export declare function useSurfaceTheme(theme?: SurfaceTheme): 'dark' | 'light';
