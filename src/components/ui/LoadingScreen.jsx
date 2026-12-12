import BrandIcon from './BrandIcon.jsx';

/**
 * Carregamento de página: papel pautado, marca e texto — nunca uma tela
 * branca vazia. Fica dentro do layout, com a barra lateral visível.
 */
export default function LoadingScreen() {
  return (
    <div
      role="status"
      aria-label="Carregando"
      className="flex min-h-[70vh] flex-col items-center justify-center gap-4 bg-paper px-6 text-center dark:bg-ink-900"
    >
      <BrandIcon size={56} className="h-14 w-14 animate-pulse" />
      <p className="font-chapter text-base font-semibold text-ink-900 dark:text-ink-50">Abrindo o capítulo…</p>
      <div aria-hidden="true" className="w-full max-w-xs space-y-2.5">
        <div className="h-2.5 animate-pulse rounded-pill bg-ink-900/10 dark:bg-white/10" />
        <div className="h-2.5 w-4/5 animate-pulse rounded-pill bg-ink-900/10 dark:bg-white/10" />
        <div className="h-2.5 w-3/5 animate-pulse rounded-pill bg-ink-900/10 dark:bg-white/10" />
      </div>
    </div>
  );
}
