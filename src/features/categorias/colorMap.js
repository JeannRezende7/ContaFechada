/**
 * Firestore only ever stores a `corKey` (e.g. 'azul'), never a raw Tailwind
 * class name — Tailwind's JIT only emits classes that appear literally in a
 * scanned source file, so a class name coming from data would be purged in
 * production builds. This map is the single place those literal classes
 * live; `Object.keys(COLOR_MAP)` is also the closed set of swatches offered
 * when creating a custom category.
 */
/**
 * `hex` mirrors `dot` for SVG charts. `marker` is the quiet paper-tint
 * treatment used for category icons: a fichário tab, not a saturated disc.
 * All category colors are muted ledger inks so they sit on cream paper.
 */
export const COLOR_MAP = {
  verde: { dot: 'bg-[#2F6B4F]', marker: 'bg-[#EAF3EC] text-[#2F6B4F] dark:bg-ink-900 dark:text-paper', chipBg: 'bg-[#EAF3EC] dark:bg-ink-900', chipText: 'text-[#2F6B4F] dark:text-paper', hex: '#2F6B4F' },
  verdeClaro: { dot: 'bg-[#5E8A6B]', marker: 'bg-[#EDF4EE] text-[#5E8A6B] dark:bg-ink-900 dark:text-paper', chipBg: 'bg-[#EDF4EE] dark:bg-ink-900', chipText: 'text-[#5E8A6B] dark:text-paper', hex: '#5E8A6B' },
  menta: { dot: 'bg-[#4E7D74]', marker: 'bg-[#EAF1EE] text-[#4E7D74] dark:bg-ink-900 dark:text-paper', chipBg: 'bg-[#EAF1EE] dark:bg-ink-900', chipText: 'text-[#4E7D74] dark:text-paper', hex: '#4E7D74' },
  azul: { dot: 'bg-[#31597D]', marker: 'bg-[#E9EEF3] text-[#31597D] dark:bg-ink-900 dark:text-paper', chipBg: 'bg-[#E9EEF3] dark:bg-ink-900', chipText: 'text-[#31597D] dark:text-paper', hex: '#31597D' },
  azulClaro: { dot: 'bg-[#5B7E99]', marker: 'bg-[#EDF2F5] text-[#5B7E99] dark:bg-ink-900 dark:text-paper', chipBg: 'bg-[#EDF2F5] dark:bg-ink-900', chipText: 'text-[#5B7E99] dark:text-paper', hex: '#5B7E99' },
  cinza: { dot: 'bg-[#66727E]', marker: 'bg-[#EEF0F1] text-[#66727E] dark:bg-ink-900 dark:text-paper', chipBg: 'bg-[#EEF0F1] dark:bg-ink-900', chipText: 'text-[#66727E] dark:text-paper', hex: '#66727E' },
  roxo: { dot: 'bg-[#665A7A]', marker: 'bg-[#EFECF2] text-[#665A7A] dark:bg-ink-900 dark:text-paper', chipBg: 'bg-[#EFECF2] dark:bg-ink-900', chipText: 'text-[#665A7A] dark:text-paper', hex: '#665A7A' },
  amarelo: { dot: 'bg-[#9A7420]', marker: 'bg-[#F7EFD8] text-[#9A7420] dark:bg-ink-900 dark:text-paper', chipBg: 'bg-[#F7EFD8] dark:bg-ink-900', chipText: 'text-[#9A7420] dark:text-paper', hex: '#9A7420' },
  vermelho: { dot: 'bg-[#A34A3C]', marker: 'bg-[#F8ECE8] text-[#A34A3C] dark:bg-ink-900 dark:text-paper', chipBg: 'bg-[#F8ECE8] dark:bg-ink-900', chipText: 'text-[#A34A3C] dark:text-paper', hex: '#A34A3C' },
  dourado: { dot: 'bg-[#8A6A1F]', marker: 'bg-[#F6EED6] text-[#8A6A1F] dark:bg-ink-900 dark:text-paper', chipBg: 'bg-[#F6EED6] dark:bg-ink-900', chipText: 'text-[#8A6A1F] dark:text-paper', hex: '#8A6A1F' },
  rosa: { dot: 'bg-[#A66A72]', marker: 'bg-[#F6ECEC] text-[#A66A72] dark:bg-ink-900 dark:text-paper', chipBg: 'bg-[#F6ECEC] dark:bg-ink-900', chipText: 'text-[#A66A72] dark:text-paper', hex: '#A66A72' },
  laranja: { dot: 'bg-[#B45F32]', marker: 'bg-[#F8EBDD] text-[#B45F32] dark:bg-ink-900 dark:text-paper', chipBg: 'bg-[#F8EBDD] dark:bg-ink-900', chipText: 'text-[#B45F32] dark:text-paper', hex: '#B45F32' },
  violeta: { dot: 'bg-[#71648A]', marker: 'bg-[#F0EDF4] text-[#71648A] dark:bg-ink-900 dark:text-paper', chipBg: 'bg-[#F0EDF4] dark:bg-ink-900', chipText: 'text-[#71648A] dark:text-paper', hex: '#71648A' },
  lima: { dot: 'bg-[#71804A]', marker: 'bg-[#EFF2E6] text-[#71804A] dark:bg-ink-900 dark:text-paper', chipBg: 'bg-[#EFF2E6] dark:bg-ink-900', chipText: 'text-[#71804A] dark:text-paper', hex: '#71804A' },
  fucsia: { dot: 'bg-[#8A5A72]', marker: 'bg-[#F4EBEF] text-[#8A5A72] dark:bg-ink-900 dark:text-paper', chipBg: 'bg-[#F4EBEF] dark:bg-ink-900', chipText: 'text-[#8A5A72] dark:text-paper', hex: '#8A5A72' },
};

export function getColor(corKey) {
  return COLOR_MAP[corKey] ?? COLOR_MAP.cinza;
}
