// ============================================
// Dino Art
// ============================================
// The inline copies are the runtime source; public/assets/dinos mirrors them
// for editing. Change both when the art changes.

export const DINO_ART: Record<string, string> = {
  rex: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72" width="72" height="72" fill="none">
<circle cx="36" cy="36" r="31" fill="#0B1030" stroke="#FFF6E5" stroke-width="2.5"></circle>
            <path d="M22 22 L26 14 L31 20 L36 13 L40 20" fill="#FFD75E"></path>
            <path d="M18 58 C18 42 22 23 36 22 C47 21 55 26 56 33 C56 37 51 39 45 39 L48 42 C44 45 39 45 36 45 L36 58 Z" fill="#7EE7A4" stroke="#00210F" stroke-width="1.4"></path>
            <circle cx="49" cy="29" r="1.4" fill="#00210F"></circle>
            <circle cx="40" cy="29" r="4" fill="#0B1030"></circle>
            <circle cx="41.4" cy="27.6" r="1.4" fill="#FFF6E5"></circle>
            <circle cx="35" cy="35" r="2.8" fill="#FF897D" opacity="0.6"></circle>
            <path d="M40 37 Q46 40 52 36" stroke="#00210F" stroke-width="2" stroke-linecap="round"></path>
            <path d="M42 38 L43.5 40.5 L45 38" fill="#FFF6E5"></path>
            <rect x="20" y="55" width="32" height="5" rx="2.5" fill="#B9C1EC" stroke="#0B1030" stroke-width="1.2"></rect>
            <path d="M16 24 A23 23 0 0 1 39 11" stroke="#FFF6E5" stroke-width="2.4" stroke-linecap="round" opacity="0.65"></path>
</svg>
  `,
  stego: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72" width="72" height="72" fill="none">
<circle cx="36" cy="36" r="31" fill="#0B1030" stroke="#FFF6E5" stroke-width="2.5"></circle>
            <path d="M18 33 L21 21 L28 28 L33 17 L40 27 L45 19 L49 30" fill="#FF897D" stroke="#241A00" stroke-width="1.2" stroke-linejoin="round"></path>
            <path d="M18 58 C18 40 24 27 37 27 C48 27 55 34 55 42 C55 46 49 48 44 48 L44 58 Z" fill="#FFD75E" stroke="#241A00" stroke-width="1.4"></path>
            <circle cx="43" cy="35" r="3.8" fill="#0B1030"></circle>
            <circle cx="44.3" cy="33.7" r="1.3" fill="#FFF6E5"></circle>
            <circle cx="37" cy="41" r="2.8" fill="#FF897D" opacity="0.65"></circle>
            <path d="M42 43 Q47 46 51 42" stroke="#241A00" stroke-width="2" stroke-linecap="round"></path>
            <rect x="20" y="55" width="32" height="5" rx="2.5" fill="#7EE7A4" stroke="#0B1030" stroke-width="1.2"></rect>
            <path d="M16 24 A23 23 0 0 1 39 11" stroke="#FFF6E5" stroke-width="2.4" stroke-linecap="round" opacity="0.65"></path>
</svg>
  `,
  trike: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72" width="72" height="72" fill="none">
<circle cx="36" cy="36" r="31" fill="#0B1030" stroke="#FFF6E5" stroke-width="2.5"></circle>
            <!-- Scalloped frill -->
            <path d="M16 44 C13 32 19 19 29 18 C34 18 37 22 38 28 L24 47 Z" fill="#9E76E8" stroke="#FFD75E" stroke-width="1.5"></path>
            <!-- Head + snout -->
            <path d="M21 58 C21 40 27 26 39 26 C49 26 55 33 55 41 C55 45 49 47 43 47 L43 58 Z" fill="#C9A6FF" stroke="#280057" stroke-width="1.4"></path>
            <!-- Brow horns & nose horn -->
            <path d="M38 27 L49 17 L44 29 Z" fill="#FFF6E5" stroke="#280057" stroke-width="1.1"></path>
            <path d="M51 35 L58 31 L53 39 Z" fill="#FFF6E5" stroke="#280057" stroke-width="1.1"></path>
            <circle cx="42" cy="35" r="3.6" fill="#0B1030"></circle>
            <circle cx="43.3" cy="33.7" r="1.2" fill="#FFF6E5"></circle>
            <circle cx="36" cy="40" r="2.6" fill="#FF897D" opacity="0.6"></circle>
            <path d="M41 43 Q46 45.5 50 42" stroke="#280057" stroke-width="2" stroke-linecap="round"></path>
            <rect x="20" y="55" width="32" height="5" rx="2.5" fill="#B9C1EC" stroke="#0B1030" stroke-width="1.2"></rect>
            <path d="M16 24 A23 23 0 0 1 39 11" stroke="#FFF6E5" stroke-width="2.4" stroke-linecap="round" opacity="0.65"></path>
</svg>
  `,
  long: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72" width="72" height="72" fill="none">
<circle cx="36" cy="36" r="31" fill="#0B1030" stroke="#FFF6E5" stroke-width="2.5"></circle>
            <path d="M18 58 C18 46 25 43 29 44 C31 37 29 29 31 22 C33 16 39 14 46 15 C51 16 54 19 53 23 C52 27 46 27 42 26 C39 29 40 38 42 46 C45 48 47 52 47 58 Z" fill="#67E8F9" stroke="#083344" stroke-width="1.4" stroke-linejoin="round"></path>
            <path d="M35 28 C34 34 35 42 36 52" stroke="#CFFAFE" stroke-width="2.4" stroke-linecap="round" opacity="0.75"></path>
            <circle cx="25" cy="50" r="2.6" fill="#FFD75E" opacity="0.9"></circle>
            <circle cx="33" cy="39" r="2" fill="#FFD75E" opacity="0.9"></circle>
            <circle cx="42" cy="51" r="1.8" fill="#FFD75E" opacity="0.9"></circle>
            <circle cx="44" cy="19.5" r="2.8" fill="#0B1030"></circle>
            <circle cx="44.9" cy="18.6" r="1" fill="#FFF6E5"></circle>
            <circle cx="40.5" cy="22.8" r="2" fill="#FF897D" opacity="0.65"></circle>
            <path d="M45 23.5 Q48.5 25 51 23" stroke="#083344" stroke-width="1.7" stroke-linecap="round"></path>
            <rect x="20" y="55" width="32" height="5" rx="2.5" fill="#B9C1EC" stroke="#0B1030" stroke-width="1.2"></rect>
            <path d="M16 24 A23 23 0 0 1 39 11" stroke="#FFF6E5" stroke-width="2.4" stroke-linecap="round" opacity="0.65"></path>
</svg>
  `,
  ptero: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72" width="72" height="72" fill="none">
<circle cx="36" cy="36" r="31" fill="#0B1030" stroke="#FFF6E5" stroke-width="2.5"></circle>
            <!-- Swept head crest -->
            <path d="M33 27 L16 15 L28 33 Z" fill="#FFD75E" stroke="#410002" stroke-width="1.2" stroke-linejoin="round"></path>
            <!-- Head & pointed beak -->
            <path d="M24 58 L25 38 C25 29 31 24 39 25 L59 33 L42 44 L42 58 Z" fill="#FF897D" stroke="#410002" stroke-width="1.4" stroke-linejoin="round"></path>
            <circle cx="38" cy="32" r="3.6" fill="#0B1030"></circle>
            <circle cx="39.2" cy="30.8" r="1.2" fill="#FFF6E5"></circle>
            <circle cx="33" cy="37" r="2.4" fill="#FFD75E" opacity="0.65"></circle>
            <path d="M40 38 Q45 40 51 36" stroke="#410002" stroke-width="1.9" stroke-linecap="round"></path>
            <rect x="20" y="55" width="32" height="5" rx="2.5" fill="#B9C1EC" stroke="#0B1030" stroke-width="1.2"></rect>
            <path d="M16 24 A23 23 0 0 1 39 11" stroke="#FFF6E5" stroke-width="2.4" stroke-linecap="round" opacity="0.65"></path>
</svg>
  `,
  anky: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72" width="72" height="72" fill="none">
<circle cx="36" cy="36" r="31" fill="#0B1030" stroke="#FFF6E5" stroke-width="2.5"></circle>
            <!-- Armored dome & lavender horns -->
            <path d="M19 33 L15 26 L24 29 L29 21 L36 27 L43 21 L47 29 L55 27 L51 34" fill="#C9A6FF" stroke="#241A00" stroke-width="1.2" stroke-linejoin="round"></path>
            <path d="M18 58 C18 40 25 28 37 28 C48 28 54 36 54 46 L54 58 Z" fill="#FFD75E" stroke="#241A00" stroke-width="1.4"></path>
            <circle cx="43" cy="37" r="3.6" fill="#0B1030"></circle>
            <circle cx="44.2" cy="35.8" r="1.2" fill="#FFF6E5"></circle>
            <circle cx="36" cy="42" r="2.6" fill="#FF897D" opacity="0.6"></circle>
            <path d="M40 45 Q45 47.5 49 44" stroke="#241A00" stroke-width="2" stroke-linecap="round"></path>
            <rect x="20" y="55" width="32" height="5" rx="2.5" fill="#B9C1EC" stroke="#0B1030" stroke-width="1.2"></rect>
            <path d="M16 24 A23 23 0 0 1 39 11" stroke="#FFF6E5" stroke-width="2.4" stroke-linecap="round" opacity="0.65"></path>
</svg>
  `,
};

export function dinoArt(key: string): string {
  const art = DINO_ART[key];
  if (!art) throw new Error(`unknown dino art: ${key}`);
  return art;
}

/** The avatar with a thicker species ring, for board tokens and chips. */
export function tokenArt(key: string, colour: string): string {
  return dinoArt(key).replace(
    /<circle cx="36" cy="36" r="31" fill="#0B1030" stroke="[^"]+" stroke-width="[^"]+"/,
    `<circle cx="36" cy="36" r="31" fill="#0B1030" stroke="${colour}" stroke-width="5"`,
  );
}

/** The avatar without its outer <svg> tag, for nesting in another SVG. */
export function dinoArtBody(key: string): string {
  return dinoArt(key)
    .trim()
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>$/, '');
}
