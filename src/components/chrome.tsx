import { useFrameMode, type SpreadId } from "@/components/frame-mode";

const links = [
  { href: "#type", label: "Identité" },
  { href: "#reading", label: "Lecture" },
  { href: "#principles", label: "Principes" },
  { href: "#tokens", label: "Démarche" },
  { href: "#grid", label: "Prose" },
  { href: "#frames", label: "Galerie" },
  { href: "#parts", label: "Bibliothèque" },
  { href: "#use", label: "Usage" },
];

export function Masthead() {
  return (
    <header data-part="masthead" className="relative">
      <div className="flex items-center justify-between gap-4 bg-teal px-4 py-3 text-paper md:px-8">
        <p className="t-mast">Khalifatane</p>
        <p className="t-folio text-paper">Vol. 01 · La feuille</p>
      </div>
      <div className="h-1.5 bg-copper" />
    </header>
  );
}

export function SectionNav() {
  const { spec, toggleSpec } = useFrameMode();
  return (
    <nav className="sticky top-0 z-20 flex items-center gap-2 border-b border-ink bg-paper px-2 md:px-6">
      <ul className="flex min-w-0 flex-1 gap-1 overflow-x-auto">
        {links.map((link) => (
          <li key={link.href} className="shrink-0">
            <a href={link.href} className="inline-flex min-h-11 items-center px-2 text-ink t-kicker">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <button
        type="button"
        aria-pressed={spec}
        onClick={toggleSpec}
        className={
          spec
            ? "inline-flex min-h-11 shrink-0 items-center bg-ink px-3 text-paper t-kicker"
            : "inline-flex min-h-11 shrink-0 items-center border border-ink px-3 text-ink t-kicker"
        }
      >
        {spec ? "Cadre actif" : "Cadre masqué"}
      </button>
    </nav>
  );
}

const views: { id: SpreadId; label: string }[] = [
  { id: "all", label: "Les quatre" },
  { id: "sequence", label: "Photo" },
  { id: "feature", label: "Site web" },
  { id: "studio", label: "Film" },
  { id: "service", label: "Nous contacter" },
];

export function FrameSwitch() {
  const { view, setView, spec } = useFrameMode();
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-teal t-kicker">07 · Galerie</p>
        <h2 className="mt-2 font-display text-5xl leading-none uppercase">What I Can</h2>
        <p className="mt-3 max-w-xl font-serif text-muted">
          {spec
            ? "Les libellés nomment chaque élément. Le cuivre marque les douze colonnes."
            : "Activez le cadre pour voir les éléments et la grille des colonnes sur les feuilles."}
        </p>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choisir une feuille">
        {views.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={view === item.id}
            onClick={() => setView(item.id)}
            className={
              view === item.id
                ? "inline-flex min-h-11 items-center bg-teal px-3 text-paper t-kicker"
                : "inline-flex min-h-11 items-center border border-ink px-3 text-ink t-kicker"
            }
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
