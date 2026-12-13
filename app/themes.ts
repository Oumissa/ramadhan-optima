// Theme catalogue. Each id has a matching [data-theme="…"] token block in
// globals.css; the <html> element carries the live theme, and every preview
// card in the picker carries its own data-theme so it paints with that
// theme's real tokens (no palette is duplicated here).

export type Theme = {
  id: string;
  label: string;
  /** One line of atmosphere, shown under the label in the picker. */
  mood: string;
  mode: "light" | "dark";
  /** Browser chrome colour on mobile (matches the theme's background). */
  chrome: string;
};

export const THEMES: readonly Theme[] = [
  { id: "parchment", label: "Parchment", mood: "Warm paper, quiet ink", mode: "light", chrome: "#f4f0e8" },
  { id: "ihram", label: "Ihram", mood: "Plain white, nothing more", mode: "light", chrome: "#f6f6f4" },
  { id: "rawdah", label: "Rawdah", mood: "Garden green and calm", mode: "light", chrome: "#eef1ea" },
  { id: "andalus", label: "Andalus", mood: "Terracotta and tilework", mode: "light", chrome: "#f3e9df" },
  { id: "maghrib", label: "Maghrib", mood: "Dusk, as the fast breaks", mode: "light", chrome: "#f6dfd0" },
  { id: "suhoor", label: "Suhoor", mood: "Blue hour before Fajr", mode: "dark", chrome: "#0d1424" },
  { id: "lantern", label: "Lantern", mood: "Amber glow of the fanous", mode: "dark", chrome: "#17110c" },
  { id: "qadr", label: "Qadr", mood: "A still, starlit night", mode: "dark", chrome: "#120f1f" },
];

export const DEFAULT_THEME = "parchment";
export const THEME_STORAGE_KEY = "ramadhan-optima-theme";

export const normalizeTheme = (id: unknown): string =>
  typeof id === "string" && THEMES.some(t => t.id === id) ? id : DEFAULT_THEME;

/** Runs in <head> before first paint so a saved theme never flashes the default. */
export const themeBootScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});var ok=${JSON.stringify(THEMES.map(t => t.id))};if(ok.indexOf(t)>-1)document.documentElement.dataset.theme=t;}catch(e){}})();`;
