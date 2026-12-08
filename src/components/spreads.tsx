import { useEffect, useState } from "react";
import {
  contributors,
  featureColumns,
  ledgers,
  steps,
  studioColumns,
} from "@/data/content";
import { useFrameMode } from "@/components/frame-mode";
import { StepCard } from "@/components/step-card";

const proofs = [
  ["A. Diop", "La ligne de marée est claire.", "bg-teal"],
  ["L. Ortiz", "Laissez le titre une mesure plus longtemps.", "bg-copper"],
  ["I. Sarr", "Coupez la voix, gardez l’ambiance.", "bg-ink"],
  ["J. Adeyemi", "Ce cadre peut rester.", "bg-teal-deep"],
];

const studioImages = [
  {
    title: "APPel MANQUÉ",
    src: "/c%20m%27a%20copine.jpg",
    alt: "Affiche du court métrage C’est ma copine",
  },
  {
    title: "Le faux-lion sans arène",
    src: "/Sampu%20.Des%20lions%20sans%20arenes.jpg",
    alt: "Image du film Le faux-lion sans arène",
  },
  {
    title: "Le fils du Damel",
    src: "/assirou.jpg",
    alt: "Image du film Le fils du Damel",
  },
];

export function Spreads() {
  const { spec, view } = useFrameMode();
  const show = (id: "sequence" | "feature" | "studio" | "service") => view === "all" || view === id;
  return (
    <div className={spec ? "spec-on" : ""}>
      {show("sequence") ? <Sequence /> : null}
      {show("feature") ? <Feature /> : null}
      {show("studio") ? <Studio /> : null}
      {show("service") ? <Service /> : null}
    </div>
  );
}

function Folio({ label }: { label: string }) {
  return (
    <footer className="flex items-center justify-between border-t border-ink px-4 py-3 md:px-8">
      <span className="t-folio">Khalifatane</span>
      <span className="t-folio">{label}</span>
    </footer>
  );
}

function Sequence() {
  return (
    <article>
      <div data-part="plate" className="relative bg-ice px-4 py-4 md:px-8 md:py-6">
        <img
          src="/img%20(4).jpg"
          alt="Deux enfants dans une embarcation sur l’eau"
          className="aspect-video w-full object-cover"
        />
      </div>
      <div className="col-guide grid items-end gap-6 px-4 pt-4 pb-8 md:grid-cols-12 md:px-8">
        <h2 data-part="wordmark" className="t-word relative md:col-span-7">
          Sunu
          <br />
          Ndar
        </h2>
        <div data-part="proof" className="lift relative border border-ink bg-card p-4 md:col-span-5 md:-mt-20 md:rotate-2">
          <p className="text-muted t-kicker">Preuves du fil</p>
          <ul className="mt-3 space-y-3">
            {proofs.map(([name, line, tone]) => (
              <li key={name} className="flex gap-3">
                <span className={`mt-1 size-6 shrink-0 rounded-full ${tone}`} />
                <span>
                  <span className="block font-display text-sm uppercase">{name}</span>
                  <span className="block font-serif text-sm">{line}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="grid gap-8 px-4 pb-10 sm:grid-cols-2 lg:grid-cols-3 md:px-8">
        {steps.slice(0, 6).map((step) => (
          <StepCard key={step.n} step={step} />
        ))}
      </div>
      <Folio label="Séquence · 01" />
    </article>
  );
}

function Feature() {
  return (
    <article className="border-t-8 border-paper-2">
      <div className="grid gap-8 px-4 py-8 sm:grid-cols-2 lg:grid-cols-3 md:px-8">
        {steps.slice(6).map((step) => (
          <StepCard key={step.n} step={step} tall />
        ))}
      </div>
      <div className="col-guide px-4 pb-10 md:px-8">
        <h2 data-part="smash" className="t-smash relative max-w-5xl">
          Plus de jeu
          <br />
          avec du sens
        </h2>
        <p data-part="standfirst" className="t-stand relative mt-5 max-w-3xl">
          Récompenser un travail qui dépasse le divertissement n’est qu’une piste. Voici comment une
          feuille défend son propos sans devenir un tableau de bord.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {featureColumns.map((column, index) => (
            <p
              key={column.slice(0, 24)}
              data-part="column"
              className={index === 0 ? "t-column relative text-justify dropcap" : "t-column relative text-justify"}
            >
              {column}
            </p>
          ))}
        </div>
      </div>
      <div data-part="banner" className="relative flex flex-col gap-1 bg-marker px-4 py-4 text-ink md:flex-row md:items-center md:justify-between md:px-8">
        <p className="font-display text-4xl leading-none uppercase">Notes de terrain</p>
        <p className="max-w-md font-serif text-sm">Quatre espaces où le cadre accomplit déjà le travail.</p>
      </div>
      <Folio label="Récit · 02" />
    </article>
  );
}

function Studio() {
  const [imageIndex, setImageIndex] = useState(0);
  const [openLedger, setOpenLedger] = useState<string | null>("APPel MANQUÉ");
  const activeFilm = studioImages[imageIndex].title;
  const isLionStory = activeFilm === "Le faux-lion sans arène";
  const isDamelStory = activeFilm === "Le fils du Damel";

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      const nextIndex = (imageIndex + 1) % studioImages.length;
      setImageIndex(nextIndex);
      setOpenLedger(studioImages[nextIndex].title);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [imageIndex]);

  return (
    <article className="border-t-8 border-paper-2">
      <div className="grid gap-3 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4 md:px-8">
        {ledgers.map((ledger, index) => (
          <article key={ledger.title} data-part="ledger" className="relative border border-ink bg-card">
            <h3>
              <button
                type="button"
                aria-expanded={openLedger === ledger.title}
                aria-controls={`ledger-${index}`}
                onClick={() => {
                  setOpenLedger(ledger.title);
                  const slideIndex = studioImages.findIndex((image) => image.title === ledger.title);
                  if (slideIndex !== -1) setImageIndex(slideIndex);
                }}
                className={`${ledger.tone} block w-full px-3 py-2 text-left text-paper t-kicker`}
              >
                {ledger.title}
              </button>
            </h3>
            {openLedger === ledger.title ? (
              index === 0 ? (
                <div id="ledger-0" className="p-3">
                  <div className="grid grid-cols-[112px_minmax(0,1fr)] gap-3">
                    <img
                      src="/c%20m%27a%20copine.jpg"
                      alt="Affiche du court métrage C’est ma copine"
                      className="aspect-[3/4] w-full border border-ink object-cover"
                    />
                    <div className="min-w-0">
                      <h4 className="font-display text-2xl leading-none uppercase">C&apos;est ma copine</h4>
                      <ul className="mt-2 flex flex-wrap gap-x-2 gap-y-1 font-serif text-xs text-muted">
                        <li>2025</li>
                        <li aria-hidden="true">·</li>
                        <li>Court métrage</li>
                        <li aria-hidden="true">·</li>
                        <li>Sénégal</li>
                      </ul>
                      <p className="mt-3 font-serif text-sm leading-snug">
                        Dans une ruelle de Médina, Pape, Baye et Ousmane jouent aux dés et plaisantent. À proximité, Aïssatou attend l’appel de Mamadou. Confrontée aux provocations des garçons et inquiète de leurs comportements suspects, elle finit par appeler la police. Une scène ordinaire révèle alors une réalité plus sombre.
                      </p>
                    </div>
                  </div>
                  <dl className="mt-3 divide-y divide-ink border-y border-ink font-serif text-xs">
                    <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-2 py-2">
                      <dt className="font-display uppercase">Réalisation</dt>
                      <dd>Khalifa DIOP</dd>
                    </div>
                    <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-2 py-2">
                      <dt className="font-display uppercase">Scénario</dt>
                      <dd>Khalifa DIOP</dd>
                    </div>
                    <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-2 py-2">
                      <dt className="font-display uppercase">Distribution</dt>
                      <dd>Pape Ngor Tine, Ousmane Boye, Khadija Sene, Aliou Gueye, Pape, Ousme, Aissatou et Baye</dd>
                    </div>
                    <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-2 py-2">
                      <dt className="font-display uppercase">Année</dt>
                      <dd>2025</dd>
                    </div>
                  </dl>
                </div>
              ) : index === 1 ? (
                <div id="ledger-1" className="p-3">
                  <div className="grid grid-cols-[112px_minmax(0,1fr)] gap-3">
                    <img
                      src="/Sampu%20.Des%20lions%20sans%20arenes.jpg"
                      alt="Affiche du court métrage Le faux-lion sans arène"
                      className="aspect-[3/4] w-full border border-ink object-cover"
                    />
                    <div className="min-w-0">
                      <h4 className="font-display text-2xl leading-none uppercase">Le faux-lion sans arène</h4>
                      <ul className="mt-2 flex flex-wrap gap-x-2 gap-y-1 font-serif text-xs text-muted">
                        <li>2025</li>
                        <li aria-hidden="true">·</li>
                        <li>Court métrage</li>
                        <li aria-hidden="true">·</li>
                        <li>Sénégal</li>
                      </ul>
                      <p className="mt-3 font-serif text-sm leading-snug">
                        À Saint-Louis, un faux-lion erre dans les rues, loin de son arène. À travers des témoignages et des reconstitutions, le film explore les obstacles à la pratique du Simb. Au Ndar-Ndar Café, musique et chorégraphie font renaître le spectacle, interrogeant la place de cette tradition dans l’espace public et la mémoire collective.
                      </p>
                    </div>
                  </div>
                  <dl className="mt-3 divide-y divide-ink border-y border-ink font-serif text-xs">
                    <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-2 py-2">
                      <dt className="font-display uppercase">Réalisation</dt>
                      <dd>Khalifa DIOP</dd>
                    </div>
                    <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-2 py-2">
                      <dt className="font-display uppercase">Scénario</dt>
                      <dd>Khalifa DIOP</dd>
                    </div>
                    <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-2 py-2">
                      <dt className="font-display uppercase">Avec</dt>
                      <dd>Ousseynou, Lamine, Aliou Kara</dd>
                    </div>
                    <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-2 py-2">
                      <dt className="font-display uppercase">Année</dt>
                      <dd>2026</dd>
                    </div>
                  </dl>
                </div>
              ) : index === 2 ? (
                <div id="ledger-2" className="p-3">
                  <div className="grid grid-cols-[112px_minmax(0,1fr)] gap-3">
                    <img
                      src="/assirou.jpg"
                      alt="Image du film Le fils du Damel"
                      className="aspect-[3/4] w-full border border-ink object-cover"
                    />
                    <div className="min-w-0">
                      <h4 className="font-display text-2xl leading-none uppercase">Le fils du Damel</h4>
                      <ul className="mt-2 flex flex-wrap gap-x-2 gap-y-1 font-serif text-xs text-muted">
                        <li>2025</li>
                        <li aria-hidden="true">·</li>
                        <li>Court métrage documentaire</li>
                        <li aria-hidden="true">·</li>
                        <li>Sénégal</li>
                      </ul>
                      <p className="mt-3 font-serif text-sm leading-snug">{ledger.body}</p>
                    </div>
                  </div>
                  <dl className="mt-3 divide-y divide-ink border-y border-ink font-serif text-xs">
                    <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-2 py-2">
                      <dt className="font-display uppercase">Réalisation</dt>
                      <dd>Khalifa DIOP</dd>
                    </div>
                    <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-2 py-2">
                      <dt className="font-display uppercase">Scénario</dt>
                      <dd>Khalifa DIOP</dd>
                    </div>
                    <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-2 py-2">
                      <dt className="font-display uppercase">Année</dt>
                      <dd>2025</dd>
                    </div>
                  </dl>
                </div>
              ) : (
                <p id={`ledger-${index}`} className="p-3 font-serif text-sm leading-snug">
                  {ledger.body}
                </p>
              )
            ) : null}
          </article>
        ))}
      </div>
      <figure data-part="figure" className="relative px-4 md:px-8">
        <img
          src={studioImages[imageIndex].src}
          alt={studioImages[imageIndex].alt}
          className="aspect-video w-full object-cover"
        />
        <figcaption className="mt-2 font-serif text-sm text-muted italic">{activeFilm}</figcaption>
      </figure>
      <div className="col-guide grid gap-8 px-4 py-8 lg:grid-cols-12 md:px-8">
        <div className="lg:col-span-8">
          <h2 className="font-display text-5xl leading-none uppercase md:text-6xl">
            {isDamelStory
              ? "Le fils du Damel"
              : isLionStory
                ? "Le faux-lion sans arène"
                : "Une fin d’après-midi à Médina"}
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {isDamelStory ? (
              <>
                <p data-part="column" className="t-column relative text-justify dropcap">
                  À travers l’histoire de Mbakhane Diop, fils de Lat Dior devenu auxiliaire de l’administration coloniale après sa formation à l’École des otages, le film revient sur les mécanismes d’assimilation des héritiers des anciens royaumes. Son parcours croise celui de Cheikh Ahmadou Bamba dans le contexte des tensions coloniales de 1903.
                </p>
                <p data-part="column" className="t-column relative text-justify">
                  Le récit interroge les contradictions d’une époque où les héritiers de la résistance africaine deviennent parfois les relais du pouvoir colonial.
                </p>
              </>
            ) : isLionStory ? (
              <>
                <p data-part="column" className="t-column relative text-justify dropcap">
                  À Saint-Louis, un faux-lion déambule dans les rues, transformant une figure du spectacle traditionnel en attraction touristique. À travers les témoignages d’un barman et d’un batteur de tam-tam, le film interroge les raisons de cette errance et les difficultés rencontrées par les acteurs du Simb. Entre portraits, gestes, musique et paroles, le récit conduit progressivement le faux-lion au Ndar-Ndar Café, où une arène symbolique est reconstruite.
                </p>
                <p data-part="column" className="t-column relative text-justify">
                  Le spectacle retrouve alors sa dimension artistique et mystique, questionnant la place des mythes urbains dans la mémoire collective.
                </p>
              </>
            ) : (
              studioColumns.map((column, index) => (
                <p
                  key={column.slice(0, 20)}
                  data-part="column"
                  className={index === 0 ? "t-column relative text-justify dropcap" : "t-column relative text-justify"}
                >
                  {column}
                </p>
              ))
            )}
          </div>
        </div>
        <aside data-part="sidebar" className="relative border border-ink bg-card lg:col-span-4">
          <h3 className="bg-ink px-4 py-3 text-paper t-kicker">
            {isDamelStory
              ? "La mise en scène du Fils du Damel"
              : isLionStory
                ? "La mise en scène du faux-lion"
                : "La mise en scène d’Appel Manqué"}
          </h3>
          <div className="space-y-3 p-4 font-serif text-sm leading-snug">
            {isDamelStory ? (
              <p>
                La mise en scène alterne images de l’ancienne école, documents d’archives, témoignages et reconstitutions. Les espaces de Saint-Louis et de Touba deviennent les lieux d’une mémoire confrontant héritage dynastique, pouvoir colonial et résistance spirituelle. Le parcours de Mbakhane est progressivement reconstitué à travers une narration visuelle qui interroge les traces laissées par l’assimilation coloniale.
              </p>
            ) : isLionStory ? (
              <p>
                La mise en scène repose sur un dispositif alternant portrait documentaire, témoignages et reconstitution fictionnelle. Le faux-lion est filmé dans sa transformation, à travers des gros plans sur son costume, ses matières et ses gestes. Son absence de parole est compensée par la voix du batteur de tam-tam, qui devient son interprète. En parallèle, les témoignages du griot confrontent deux perceptions du phénomène. Le jardin du pont devient progressivement un espace de représentation où la musique, les notes mystiques et la chorégraphie reconstruisent symboliquement l’arène du Simb.
              </p>
            ) : (
              <>
                <p>
                  La mise en scène d’<em>Appel Manqué</em> repose sur un décor statique et une interprétation très dynamique des acteurs. Le film privilégie un plan maître, entrecoupé de plans de coupe, avec deux traitements sonores : des séquences musicalisées et d’autres laissées sans musique.
                </p>
                <p>
                  Le cadre reste relativement fixe. Ce choix permet de concentrer l’attention sur les déplacements, les gestes, les regards et les interactions entre les personnages. Le dynamisme naît principalement du jeu des acteurs, qui donnent vie à un espace visuellement immobile.
                </p>
                <p>
                  La composition de l’image intègre également une perspective fuyante sur le pont Faidherbe, créant une profondeur visuelle et inscrivant le récit dans le paysage de Saint-Louis. L’alternance entre musique et silence accompagne les variations de tension et permet de faire évoluer la perception du spectateur sans multiplier les mouvements de caméra.
                </p>
              </>
            )}
          </div>
        </aside>
      </div>
      <Folio label="Studio · 03" />
    </article>
  );
}

function Service() {
  return (
    <article className="border-t-8 border-paper-2">
      <div className="grid gap-8 px-4 py-8 lg:grid-cols-12 md:px-8">
        <div className="lg:col-span-8">
          <div className="grid items-center gap-6 sm:grid-cols-12">
            <img
              src="/eprose.jpg"
              alt="Logo e-prose avec le slogan « Réanimez votre communication »"
              className="aspect-square w-full object-cover sm:col-span-5"
            />
            <div className="sm:col-span-7">
              <p className="text-muted t-folio">Objet témoin · non disponible à la vente</p>
              <h2 data-part="marker" className="relative mt-2 font-display text-5xl leading-none uppercase md:text-6xl">
                Prenez votre carte presse <span className="bg-marker px-1">ouverte</span>
              </h2>
            </div>
          </div>
          <p className="t-column mt-6 max-w-2xl">
            Une feuille de réponse n’est pas un écran de formulaire. C’est une page avec un objet, un mot
            détaché et un blanc que chacun peut compléter. Le jeton représente l’objet rond proposé.
            Le mot jaune est l’offre. Un seul mot.
          </p>
          <Blank />
        </div>
        <aside data-part="rail" className="relative border border-ink bg-card lg:col-span-4">
          <h3 className="bg-ink px-4 py-3 text-paper t-kicker">Contributeurs</h3>
          <ul className="divide-y divide-ink">
            {contributors.map((person) => (
              <li key={person.name} className="px-4 py-3">
                <p className="font-display text-xl leading-none uppercase">{person.name}</p>
                <p className="mt-1 font-serif text-sm italic">{person.cite}</p>
                <p className="mt-2 font-serif text-sm leading-snug">{person.bio}</p>
              </li>
            ))}
          </ul>
          <p className="border-t border-ink px-4 py-3 font-serif text-sm leading-snug">
            <span className="t-kicker">Correction. </span>
            Une erreur de production a supprimé une phrase dans la dernière maquette. La ligne complète
            est revenue dans la colonne. L’éditeur le regrette.
          </p>
        </aside>
      </div>
      <div className="mx-4 mb-8 border border-ink bg-ice px-4 py-6 md:mx-8">
        <p className="font-serif text-4xl italic leading-none md:text-5xl">Lire sur la feuille.</p>
        <p className="mt-2 max-w-md font-serif text-sm">
          La plaque d’abonnement est en serif italique, pas dans une troisième famille. Elle vient en
          bas, après la demande.
        </p>
      </div>
      <Folio label="Service · 04" />
    </article>
  );
}

function Blank() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [reply, setReply] = useState("post");
  const [error, setError] = useState("");
  const [done, setDone] = useState("");

  return (
    <form
      data-part="blank"
      className="relative mt-6 border border-ink bg-card p-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (name.trim().length < 2 || city.trim().length < 2) {
          setDone("");
          setError("Un nom et une ville. Les deux doivent contenir au moins deux lettres.");
          return;
        }
        setError("");
        setDone(`${name.trim()} · ${city.trim()} · ${reply}. Conservé uniquement sur cette page.`);
      }}
    >
      <p className="t-kicker">Zone de réponse</p>
      <p className="mt-1 font-serif text-sm text-muted">Maquette. Rien n’est envoyé ni enregistré.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="t-kicker">Nom</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-1 min-h-11 w-full border-b border-ink bg-transparent font-serif outline-none"
            autoComplete="name"
          />
        </label>
        <label className="block">
          <span className="t-kicker">Ville</span>
          <input
            value={city}
            onChange={(event) => setCity(event.target.value)}
            className="mt-1 min-h-11 w-full border-b border-ink bg-transparent font-serif outline-none"
            autoComplete="address-level2"
          />
        </label>
      </div>
      <fieldset className="mt-4">
        <legend className="t-kicker">Réponse par</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {[
            ["post", "Courrier"],
            ["wire", "Message"],
            ["later", "Plus tard"],
          ].map(([value, label]) => (
            <label key={value} className="inline-flex min-h-11 items-center gap-2 pr-3 font-serif">
              <input
                type="radio"
                name="reply"
                value={value}
                checked={reply === value}
                onChange={() => setReply(value)}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      {error ? <p className="mt-3 font-serif text-sm text-copper">{error}</p> : null}
      {done ? <p className="mt-3 font-serif text-sm">{done}</p> : null}
      <button type="submit" className="mt-4 inline-flex min-h-11 items-center bg-teal px-4 text-paper t-kicker">
        Réserver ma place
      </button>
    </form>
  );
}
