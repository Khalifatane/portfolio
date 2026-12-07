import { useState } from "react";
import { parts, principles, tokens, typeRoles, uses } from "@/data/content";
import { useFrameMode, type SpreadId } from "@/components/frame-mode";

const minis: { id: Exclude<SpreadId, "all">; index: string; job: string; note: string }[] = [
  { id: "sequence", index: "01", job: "Développeur Full Stack", note: "Planche, signature, neuf gestes numérotés." },
  { id: "feature", index: "02", job: "Chargé de communication", note: "Manchette, accroche, trois colonnes, bandeau." },
  { id: "studio", index: "03", job: "Assistant réalisateur", note: "Quatre registres, une figure, une encadré." },
  { id: "service", index: "04", job: "Graphic designer", note: "Objet, un mot mis en valeur, un blanc." },
];

export function Reading() {
  const { setView } = useFrameMode();
  return (
    <section id="reading" className="scroll-mt-28 px-4 py-12 md:px-8">
      <p className="text-teal t-kicker">02 · Lecture</p>
      <h2 className="mt-2 max-w-3xl font-display text-5xl leading-none uppercase md:text-6xl">
        Who I Am
      </h2>
      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <p className="t-column">
            Je suis Khalifa Diop.
          </p>
          <p className="t-column">
            Je suis professionnel de la communication et des technologies créatives, à l’intersection de
            la culture, des médias et de l’innovation numérique.
          </p>
          <p className="t-column">
            Mon parcours associe socio-anthropologie, sciences de la communication, FinTech et industries
            culturelles et créatives, ainsi que des formations au cinéma et au développement logiciel.
          </p>
          <p className="t-column">
            Je cherche à comprendre comment la communication accompagne l’adoption des technologies,
            comment les plateformes numériques transforment les industries et comment la culture peut devenir
            un moteur de changement social.
          </p>
          <p className="t-column">
            Mes travaux réunissent narration audiovisuelle, réalisation, photographie, développement web et
            stratégie de communication. J’aborde la technologie non seulement comme un outil technique,
            mais aussi comme un phénomène social, économique et culturel.
          </p>
          <p className="t-column">
            Mes domaines d’intérêt comprennent la FinTech, les plateformes numériques, l’entrepreneuriat
            culturel, les industries créatives, la communication multimédia et la production audiovisuelle.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
          {minis.map((mini) => (
            <button
              key={mini.id}
              type="button"
              onClick={() => {
                setView(mini.id);
                document.getElementById("frames")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="border border-ink bg-card p-3 text-left"
            >
              <span className="text-teal t-folio">{mini.index}</span>
              <span className="mt-2 block font-display text-3xl leading-none uppercase">{mini.job}</span>
              <span className="mt-2 block font-serif text-sm leading-snug">{mini.note}</span>
              <MiniWire id={mini.id} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function MiniWire({ id }: { id: Exclude<SpreadId, "all"> }) {
  if (id === "sequence") {
    return (
      <span className="mt-3 grid gap-1" aria-hidden="true">
        <span className="h-1.5 bg-teal" />
        <span className="h-1 bg-copper" />
        <span className="h-6 bg-ice" />
        <span className="grid grid-cols-3 gap-1">
          <span className="h-4 bg-ink/15" />
          <span className="h-4 bg-ink/15" />
          <span className="h-4 bg-ink/15" />
        </span>
      </span>
    );
  }
  if (id === "feature") {
    return (
      <span className="mt-3 grid gap-1" aria-hidden="true">
        <span className="h-4 bg-ink" />
        <span className="grid grid-cols-3 gap-1">
          <span className="h-8 bg-ink/15" />
          <span className="h-8 bg-ink/15" />
          <span className="h-8 bg-ink/15" />
        </span>
        <span className="h-2 bg-marker" />
      </span>
    );
  }
  if (id === "studio") {
    return (
      <span className="mt-3 grid gap-1" aria-hidden="true">
        <span className="grid grid-cols-4 gap-1">
          <span className="h-5 bg-teal" />
          <span className="h-5 bg-ink" />
          <span className="h-5 bg-copper" />
          <span className="h-5 bg-teal-deep" />
        </span>
        <span className="h-5 bg-ice" />
        <span className="grid grid-cols-3 gap-1">
          <span className="col-span-2 h-6 bg-ink/15" />
          <span className="h-6 bg-ink" />
        </span>
      </span>
    );
  }
  return (
    <span className="mt-3 grid grid-cols-3 gap-1" aria-hidden="true">
      <span className="h-10 rounded-full bg-paper-2" />
      <span className="col-span-2 grid gap-1">
        <span className="h-3 bg-marker" />
        <span className="h-6 border border-ink" />
      </span>
    </span>
  );
}

export function Principles() {
  return (
    <section id="principles" className="scroll-mt-28 border-t border-ink px-4 py-12 md:px-8">
      <p className="text-teal t-kicker">03 · Principes professionnels</p>
      <h2 className="mt-2 font-display text-5xl leading-none uppercase">How I Do</h2>
      <ol className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {principles.map((item) => (
          <li key={item.n} className="border-t border-ink pt-3">
            <span className="font-display text-3xl leading-none text-teal">{item.n}</span>
            <h3 className="mt-2 t-kicker">{item.title}</h3>
            <p className="mt-2 font-serif text-sm leading-snug">{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Tokens() {
  return (
    <section id="tokens" className="scroll-mt-28 border-t border-ink px-4 py-12 md:px-8">
      <p className="text-teal t-kicker">04 · Démarche</p>
      <h2 className="mt-2 font-display text-5xl leading-none uppercase">Which Way I Do</h2>
      <p className="mt-4 max-w-2xl font-serif text-muted">
        Ma démarche s’appuie sur le fonctionnalisme, la documentation, la composition, la reconnaissance
        des formes, les codes culturels, l’analyse et la sémiotique. Ce sont des façons complémentaires
        d’observer, d’interpréter et de construire du sens.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tokens.map((token) => (
          <li key={token.token}>
            <Swatch name={token.name} token={token.token} role={token.role} swatch={token.swatch} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Swatch({
  name,
  token,
  role,
  swatch,
}: {
  name: string;
  token: string;
  role: string;
  swatch: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard.writeText(token).then(
          () => {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1200);
          },
          () => setCopied(false),
        );
      }}
      className="block w-full border border-ink bg-card p-3 text-left"
    >
      <span className={`block h-16 border border-ink ${swatch}`} />
      <span className="mt-3 block t-kicker">{name}</span>
      <span className="mt-1 block font-serif text-sm">{copied ? "Copié" : token}</span>
      <span className="mt-1 block font-serif text-sm text-muted">{role}</span>
    </button>
  );
}

export function TypeSpecimen() {
  return (
    <section id="type" className="scroll-mt-28 border-t border-ink px-4 py-12 md:px-8">
      <p className="text-teal t-kicker">01 · Identité</p>
      <h2 className="mt-2 font-display text-5xl leading-none uppercase">KHALIFADIOP.</h2>
      <p className="mt-4 max-w-2xl font-serif text-muted">
        COMMUNICATION · CULTURE · TECHNOLOGIE
      </p>
      <ul className="mt-8 divide-y divide-ink border-y border-ink">
        {typeRoles.map((role) => (
          <li key={role.name} className="grid items-end gap-3 py-5 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <p className="text-teal t-kicker">{role.name}</p>
              <p className="mt-2 font-serif text-sm text-muted">{role.note}</p>
            </div>
            <p className={`text-ink lg:col-span-9 ${role.className}`}>{role.sample}</p>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-teal t-kicker">KH. DIOP · PROFIL PROFESSIONNEL</p>
    </section>
  );
}

export function Parts() {
  return (
    <section id="parts" className="scroll-mt-28 border-t border-ink px-4 py-12 md:px-8">
      <p className="text-teal t-kicker">08 · Bibliothèque</p>
      <h2 className="mt-2 font-display text-5xl leading-none uppercase">La boîte à outils</h2>
      <p className="mt-4 max-w-2xl font-serif text-muted">
        Quinze éléments. Un système interdisciplinaire reliant communication, culture, cinéma, recherche
        et technologie.
      </p>
      <div className="mt-6 overflow-x-auto border border-ink">
        <table className="w-full min-w-xl text-left">
          <thead className="bg-ink text-paper">
            <tr>
              <th className="px-3 py-3 t-kicker">Élément</th>
              <th className="px-3 py-3 t-kicker">Domaine</th>
              <th className="px-3 py-3 t-kicker">Principe</th>
            </tr>
          </thead>
          <tbody>
            {parts.map((part) => (
              <tr key={part.name} className="border-t border-ink align-top">
                <th className="px-3 py-3 font-display text-lg font-medium uppercase">{part.name}</th>
                <td className="px-3 py-3 font-serif text-sm">{part.where}</td>
                <td className="px-3 py-3 font-serif text-sm">{part.rule}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function GridNote() {
  return (
    <section id="grid" className="scroll-mt-28 border-t border-ink px-4 py-12 md:px-8">
      <p className="text-teal t-kicker">06 · Grid</p>
      <h2 className="mt-2 font-display text-5xl leading-none uppercase">Poète, romancier</h2>
      <p className="mt-4 max-w-2xl font-serif">
        Mon écriture est libre, brute et volontairement imparfaite. Je refuse la métrique stricte, les
        rimes obligées et les règles académiques. Je préfère le vers libre, le langage parlé, les fautes
        assumées, les images quotidiennes et les ruptures de ton. Je mélange le trivial et le
        philosophique, le local et l’universel, l’humour et la gravité. Je cite rarement ; je traverse
        plutôt les références pour les tordre à mon usage. Mon style est celui d’un témoin qui note, d’un
        solitaire qui dialogue avec lui-même, d’un poète qui préfère la vérité bancale à la beauté savante.
      </p>
      <div className="mt-6 grid grid-cols-12 gap-1" aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => (
          <span key={index} className="flex h-10 items-end bg-ice px-1 font-display text-sm text-teal-deep">
            {index + 1}
          </span>
        ))}
        <span className="col-span-4 h-8 bg-teal/20" />
        <span className="col-span-4 h-8 bg-teal/40" />
        <span className="col-span-4 h-8 bg-teal/20" />
        <span className="col-span-8 h-8 bg-ink/15" />
        <span className="col-span-4 h-8 bg-ink" />
      </div>
      <p className="mt-3 font-serif text-sm text-muted">
        Chaque numéro ouvre une porte et chaque clic vous invite à entrer.
      </p>
    </section>
  );
}

export function Use() {
  return (
    <section id="use" className="scroll-mt-28 border-t border-ink px-4 py-12 md:px-8">
      <p className="text-teal t-kicker">09 · Usage</p>
      <h2 className="mt-2 font-display text-5xl leading-none uppercase">Choisissez d’abord une fonction</h2>
      <ol className="mt-8 divide-y divide-ink border-y border-ink">
        {uses.map((item, index) => (
          <li key={item.frame} className="grid gap-2 py-4 md:grid-cols-12 md:items-baseline">
            <span className="font-display text-3xl leading-none text-teal md:col-span-1">
              {index + 1}
            </span>
            <span className="t-kicker md:col-span-3">{item.job}</span>
            <span className="font-display text-2xl uppercase md:col-span-2">{item.frame}</span>
            <span className="font-serif md:col-span-6">{item.when}</span>
          </li>
        ))}
      </ol>
      <p className="mt-6 max-w-2xl font-serif text-muted">
        Ne mélangez pas une manchette dans une séquence et ne numérotez pas un récit. Si une page réclame
        à la fois une leçon et un argument, elle devient deux feuilles — comme dans la maquette.
      </p>
    </section>
  );
}
