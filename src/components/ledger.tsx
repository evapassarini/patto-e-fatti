import { useState } from "react";
import { clsx } from "clsx";
import {
  CHAPTER_BANDS,
  CLAIMS,
  CONTRASTS,
  LETTURE,
  MOVES,
  OFFICIAL,
  PROMISES,
  STATUS_LABEL,
  TRAJECTORY,
  type PromiseItem,
  type Sponsor,
  type Status,
} from "@/data/promises";

const CHAPTERS = [
  "Fisco",
  "Lavoro ed economia",
  "Infrastrutture",
  "Riforme",
  "Immigrazione",
  "Sicurezza",
  "Esteri e difesa",
  "Sanità",
  "Istruzione",
  "Famiglia",
  "Energia",
  "Ambiente",
  "Agricoltura",
  "Made in Italy",
  "Cultura e turismo",
  "Sport",
] as const;

const SPONSORS: Sponsor[] = [
  "Fratelli d'Italia",
  "Lega",
  "Forza Italia",
  "Programma comune",
];

type StatusFilter = "tutte" | Status;

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

function tally(items: PromiseItem[], status: Status) {
  return items.filter((item) => item.status === status).length;
}

export function Ledger() {
  const [status, setStatus] = useState<StatusFilter>("tutte");
  const [sponsor, setSponsor] = useState<Sponsor | "tutti">("tutti");
  const [chapter, setChapter] = useState<string>("tutti");
  const [structuralOnly, setStructuralOnly] = useState(true);
  const [query, setQuery] = useState("");
  const [focusId, setFocusId] = useState<string | null>(null);
  const [selected, setSelected] = useState("pressione-fiscale");

  const focus = CONTRASTS.find((item) => item.id === focusId) ?? null;

  const q = query.trim().toLowerCase();
  const visible = PROMISES.filter((item) => {
    if (focus && !focus.ids.some((id) => id === item.id)) return false;
    if (status !== "tutte" && item.status !== status) return false;
    if (sponsor !== "tutti" && item.sponsor !== sponsor) return false;
    if (chapter !== "tutti" && item.chapter !== chapter) return false;
    if (structuralOnly && item.weight !== "strutturale") return false;
    if (!q) return true;
    const note = LETTURE[item.id];
    const hay = `${item.title} ${item.chapter} ${item.promise} ${item.facts} ${item.sponsor} ${note?.lettura ?? ""} ${note?.resta ?? ""} ${note?.prima ?? ""}`.toLowerCase();
    return hay.includes(q);
  });

  const current = visible.find((item) => item.id === selected) ?? visible[0];

  function pick(id: string) {
    setSelected(id);
    if (window.matchMedia("(max-width: 1023px)").matches) scrollTo("scheda");
  }

  function openMove(id: string) {
    setFocusId(null);
    setStatus("tutte");
    setSponsor("tutti");
    setChapter("tutti");
    setQuery("");
    setStructuralOnly(true);
    setSelected(id);
    scrollTo("scheda");
  }

  function applyStatus(next: StatusFilter) {
    setStatus(next);
    setFocusId(null);
    scrollTo("registro");
  }

  function openContrast(id: string) {
    const node = CONTRASTS.find((item) => item.id === id);
    setFocusId(id);
    setStatus("tutte");
    setSponsor("tutti");
    setChapter("tutti");
    setStructuralOnly(false);
    setQuery("");
    if (node) setSelected(node.ids[0]);
    scrollTo("registro");
  }

  const documented = {
    mantenute: tally(PROMISES, "mantenuta"),
    inCorso: tally(PROMISES, "in-corso"),
    nonMantenute: tally(PROMISES, "non-mantenuta"),
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-20 border-b border-ink/15 bg-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#conto" className="font-display text-xl leading-none">
            Patto e fatti
          </a>
          <nav className="flex items-center gap-4 text-sm">
            <a href="#registro" className="underline-offset-4 hover:underline">
              Registro
            </a>
            <a href="#capitoli" className="hidden underline-offset-4 hover:underline sm:inline">
              Capitoli
            </a>
            <a href="#metodo" className="underline-offset-4 hover:underline">
              Metodo
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <section id="conto" className="scroll-mt-20 border-b border-ink pt-8 pb-10">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-xs tracking-widest text-muted uppercase">
            <p>XIX legislatura · Governo Meloni</p>
            <p>14 dicembre 2026</p>
          </div>
          <h1 className="mt-6 max-w-3xl font-display text-5xl leading-none sm:text-7xl">
            Patto e fatti
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed">
            Il programma con cui il centrodestra ha vinto nel 2022, messo accanto a ciò che
            è diventato un provvedimento. Non è un voto al governo: è il conto delle
            promesse.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            {OFFICIAL.program}, elezioni del {OFFICIAL.election}. Il conto ufficiale è di{" "}
            {OFFICIAL.sourceName} al {OFFICIAL.asOf}: {OFFICIAL.mantenute} mantenute,{" "}
            {OFFICIAL.inCorso} in corso, {OFFICIAL.nonMantenute} non mantenute, su{" "}
            {OFFICIAL.total}. Il governo è ancora in carica.
          </p>

          <div className="mt-10 grid items-end gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div>
              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                <ScoreButton
                  value={OFFICIAL.mantenute}
                  label="Mantenute"
                  hint="Provvedimento definitivo"
                  active={status === "mantenuta" && !focus}
                  onClick={() => applyStatus(status === "mantenuta" ? "tutte" : "mantenuta")}
                  tone="ink"
                />
                <ScoreButton
                  value={OFFICIAL.inCorso}
                  label="In corso"
                  hint="Risultato solo parziale"
                  active={status === "in-corso" && !focus}
                  onClick={() => applyStatus(status === "in-corso" ? "tutte" : "in-corso")}
                  tone="muted"
                />
                <ScoreButton
                  value={OFFICIAL.nonMantenute}
                  label="Non mantenute"
                  hint="Non attuate, o cadute"
                  active={status === "non-mantenuta" && !focus}
                  onClick={() =>
                    applyStatus(status === "non-mantenuta" ? "tutte" : "non-mantenuta")
                  }
                  tone="accent"
                />
              </div>
              <p className="mt-6 max-w-xl text-base leading-relaxed">
                Meno della metà è un atto chiuso. Più di una promessa su due è in ritardo
                oppure non è stata mantenuta. I tre numeri si cliccano e filtrano il
                registro: lì però non ci sono tutti e cento i titoli. Pagella non ha
                pubblicato l’elenco integrale in un’unica tabella.
              </p>
            </div>
            <Mosaic />
          </div>
        </section>

        <section className="border-b border-ink/15 py-12" aria-labelledby="nodi-title">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="nodi-title" className="font-display text-3xl leading-tight sm:text-4xl">
              Dove il conto si contraddice
            </h2>
            <p className="hidden text-sm text-muted sm:block">Quattro nodi, non la media</p>
          </div>
          <div className="mt-8 grid gap-px bg-ink/15 sm:grid-cols-2">
            {CONTRASTS.map((node) => (
              <article key={node.id} className="bg-paper p-5 sm:p-6">
                <p className="text-xs tracking-widest text-accent uppercase">{node.kicker}</p>
                <h3 className="mt-3 font-display text-2xl leading-tight">{node.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{node.reading}</p>
                <button
                  type="button"
                  onClick={() => openContrast(node.id)}
                  className="mt-5 text-sm underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
                >
                  Apri le schede
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="border-b border-ink/15 py-12" aria-labelledby="anno-title">
          <h2 id="anno-title" className="font-display text-3xl leading-tight sm:text-4xl">
            Lo stesso elenco, un anno prima
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Pagella, {TRAJECTORY.asOf}. Allora le cento voci erano {TRAJECTORY.mantenute}{" "}
            mantenute, {TRAJECTORY.inCorso} in corso, {TRAJECTORY.nonMantenute} non
            mantenute e {TRAJECTORY.compromesse} compromesse: scelte già in direzione
            opposta alla promessa, o che la rendevano più difficile. Nel 2026 quella
            quarta voce non c’è più.{" "}
            {TRAJECTORY.nonMantenute} più {TRAJECTORY.compromesse} fa 19, non 22: non è
            una somma, è un altro conteggio.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <article className="border-t border-ink pt-4">
              <h3 className="text-xs tracking-widest text-muted uppercase">Mantenute</h3>
              <p className="mt-2 font-display text-4xl tabular-nums leading-none">
                {TRAJECTORY.mantenute}
                <span className="text-muted"> → {OFFICIAL.mantenute}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Diciotto in più chiuse in dodici mesi. Dentro ci sono atti veri e misure
                di settore.
              </p>
            </article>
            <article className="border-t border-ink pt-4">
              <h3 className="text-xs tracking-widest text-muted uppercase">In corso</h3>
              <p className="mt-2 font-display text-4xl tabular-nums leading-none">
                {TRAJECTORY.inCorso}
                <span className="text-muted"> → {OFFICIAL.inCorso}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Una parte è diventata provvedimento. Un’altra è uscita dal binario.
              </p>
            </article>
            <article className="border-t border-ink pt-4">
              <h3 className="text-xs tracking-widest text-accent uppercase">Non chiuse</h3>
              <p className="mt-2 font-display text-4xl tabular-nums leading-none">
                {TRAJECTORY.nonMantenute}+{TRAJECTORY.compromesse}
                <span className="text-accent"> → {OFFICIAL.nonMantenute}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Le compromesse del 2025 sono state riassorbite. Il totale del 2026 è più
                alto della loro somma.
              </p>
            </article>
          </div>
          <ul className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
            {MOVES.map((move) => (
              <li key={move.id}>
                <button
                  type="button"
                  onClick={() => openMove(move.id)}
                  className="grid w-full gap-2 py-4 text-left sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] sm:gap-8"
                >
                  <span>
                    <span className="block font-display text-xl leading-tight">{move.title}</span>
                    <span className="mt-1 block text-xs tracking-widest text-muted uppercase">
                      {move.from} → {move.to}
                    </span>
                  </span>
                  <span className="text-sm leading-relaxed text-muted">{move.note}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            <a
              href={TRAJECTORY.sourceUrl}
              className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
            >
              Pagella Politica, il Promessometro a tre anni, 21 ottobre 2025
            </a>
          </p>
        </section>

        <section id="registro" className="scroll-mt-20 py-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl leading-tight sm:text-4xl">Registro</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {PROMISES.length} schede documentate, di cui {documented.mantenute} mantenute,{" "}
              {documented.inCorso} in corso e {documented.nonMantenute} non mantenute. Non
              sono le {OFFICIAL.total} del Promessometro: sono quelle che le fonti
              chiamano per nome. Il peso «strutturale» è una nostra lettura, sulla
              distinzione di Pagella tra riforme di sistema e misure di settore.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              <FilterChip on={status === "tutte" && !focus} onClick={() => applyStatus("tutte")}>
                Tutti gli esiti
              </FilterChip>
              <FilterChip
                on={status === "mantenuta" && !focus}
                onClick={() => applyStatus("mantenuta")}
              >
                Mantenute
              </FilterChip>
              <FilterChip
                on={status === "in-corso" && !focus}
                onClick={() => applyStatus("in-corso")}
              >
                In corso
              </FilterChip>
              <FilterChip
                on={status === "non-mantenuta" && !focus}
                onClick={() => applyStatus("non-mantenuta")}
              >
                Non mantenute
              </FilterChip>
              <FilterChip on={structuralOnly} onClick={() => setStructuralOnly(true)}>
                Solo strutturali
              </FilterChip>
              <FilterChip on={!structuralOnly} onClick={() => setStructuralOnly(false)}>
                Tutte le schede
              </FilterChip>
            </div>

            <div className="flex flex-wrap gap-2">
              <FilterChip on={sponsor === "tutti"} onClick={() => setSponsor("tutti")}>
                Tutti i partiti
              </FilterChip>
              {SPONSORS.map((name) => (
                <FilterChip
                  key={name}
                  on={sponsor === name}
                  onClick={() => setSponsor(sponsor === name ? "tutti" : name)}
                >
                  {name}
                </FilterChip>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_16rem]">
              <label className="block">
                <span className="sr-only">Cerca nel registro</span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Cerca: flat tax, ponte, sanità…"
                  className="h-12 w-full border border-ink/20 bg-card px-3 text-base text-ink placeholder:text-muted"
                />
              </label>
              <label className="block">
                <span className="sr-only">Capitolo</span>
                <select
                  value={chapter}
                  onChange={(event) => setChapter(event.target.value)}
                  className="h-12 w-full border border-ink/20 bg-card px-3 text-base text-ink"
                >
                  <option value="tutti">Tutti i capitoli</option>
                  {CHAPTERS.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {focus ? (
              <p className="flex flex-wrap items-center gap-3 text-sm">
                <span>Nodo aperto: {focus.kicker}.</span>
                <button
                  type="button"
                  onClick={() => setFocusId(null)}
                  className="underline decoration-ink/30 underline-offset-4"
                >
                  Chiudi il nodo
                </button>
              </p>
            ) : null}
          </div>

          <p className="mt-6 text-sm text-muted">
            {visible.length === 0
              ? "Nessuna scheda con questi filtri."
              : `${visible.length} ${visible.length === 1 ? "scheda" : "schede"} con questi filtri.`}
          </p>

          <div className="mt-4 grid items-start gap-8 lg:grid-cols-2">
            <ul className="border-t border-ink/15">
              {visible.map((item) => {
                const on = current?.id === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => pick(item.id)}
                      aria-pressed={on}
                      className={clsx(
                        "w-full border-b border-ink/15 px-3 py-4 text-left",
                        on ? "bg-ink text-paper" : "hover:bg-card",
                      )}
                    >
                      <span
                        className={clsx(
                          "text-xs tracking-widest uppercase",
                          on && "text-card",
                          !on && item.status === "non-mantenuta" && "text-accent",
                          !on && item.status !== "non-mantenuta" && "text-muted",
                        )}
                      >
                        {STATUS_LABEL[item.status]}
                      </span>
                      <span className="mt-1 block font-display text-2xl leading-tight">
                        {item.title}
                      </span>
                      <span className={clsx("mt-2 block text-sm", on ? "text-card" : "text-muted")}>
                        {item.chapter}
                        {" · "}
                        {item.weight === "strutturale" ? "Strutturale" : "Di settore"}
                        {item.sponsor !== "Programma comune" ? ` · ${item.sponsor}` : ""}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div id="scheda" className="scroll-mt-20 lg:sticky lg:top-20">
              {current ? <Sheet item={current} /> : <EmptySheet />}
            </div>
          </div>
        </section>

        <section id="capitoli" className="scroll-mt-20 border-t border-ink/15 py-12">
          <h2 className="font-display text-3xl leading-tight sm:text-4xl">
            I capitoli, senza finte percentuali
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Pagella ordina i 15 capitoli del programma ma non pubblica il conteggio
            esatto di ciascuno. Qui si riporta solo la fascia, come scritta il 21
            ottobre 2026.
          </p>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {CHAPTER_BANDS.map((band) => (
              <article key={band.band} className="border-t border-ink pt-4">
                <h3 className="font-display text-2xl">{band.band}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{band.note}</p>
                <ul className="mt-4 space-y-2 text-base">
                  {band.chapters.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-ink/15 py-12" aria-labelledby="bandiere-title">
          <h2 id="bandiere-title" className="font-display text-3xl leading-tight sm:text-4xl">
            Le bandiere, non il programma intero
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Il 40, 38 e 22 non è spezzato per partito: Pagella misura il testo firmato
            insieme. Sotto, solo le schede in cui una promessa è associata in modo
            riconoscibile a una forza. Le altre restano del programma comune.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SPONSORS.map((name) => {
              const rows = PROMISES.filter((item) => item.sponsor === name);
              return (
                <article key={name} className="border-t border-ink pt-4">
                  <h3 className="font-display text-2xl leading-tight">{name}</h3>
                  <p className="mt-3 font-display text-4xl tabular-nums leading-none">
                    {rows.length}
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    {tally(rows, "mantenuta")} mantenute · {tally(rows, "in-corso")} in corso ·{" "}
                    {tally(rows, "non-mantenuta")} no
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSponsor(name);
                      setFocusId(null);
                      setStructuralOnly(false);
                      scrollTo("registro");
                    }}
                    className="mt-4 text-sm underline decoration-ink/30 underline-offset-4"
                  >
                    Vedi le schede
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <section className="border-t border-ink/15 py-12" aria-labelledby="rivendicazioni-title">
          <h2
            id="rivendicazioni-title"
            className="font-display text-3xl leading-tight sm:text-4xl"
          >
            Quello che il governo mette in conto
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            A quattro anni dall’insediamento la maggioranza ha pubblicato un proprio
            bilancio. Accanto, il dato usato dai monitoraggi indipendenti. Sono due
            racconti, non due colonne dello stesso foglio.
          </p>
          <div className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
            {CLAIMS.map((row) => (
              <article key={row.id} className="grid gap-4 py-6 md:grid-cols-2 md:gap-10">
                <div>
                  <p className="text-xs tracking-widest text-muted uppercase">{row.topic}</p>
                  <h3 className="mt-2 font-display text-xl">La rivendicazione</h3>
                  <p className="mt-2 text-sm leading-relaxed">{row.claim}</p>
                </div>
                <div>
                  <p className="text-xs tracking-widest text-accent uppercase">Il riscontro</p>
                  <h3 className="mt-2 font-display text-xl">I fatti citati dal monitoraggio</h3>
                  <p className="mt-2 text-sm leading-relaxed">{row.check}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="metodo" className="scroll-mt-20 border-t border-ink/15 py-12">
          <h2 className="font-display text-3xl leading-tight sm:text-4xl">Come si legge</h2>
          <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed">
            <p>
              Una promessa è mantenuta solo se è diventata un provvedimento concreto e
              definitivo. È in corso se il risultato è parziale. È non mantenuta se non è
              stata attuata, se è caduta (come la riforma della giustizia al referendum) o
              se i tempi della legislatura la rendono irrealistica, come il ponte.
            </p>
            <p>
              La base è il programma comune, non i comizi e non i programmi dei singoli
              partiti quando si contraddicono. Per questo una bandiera della Lega o di
              Fratelli d’Italia resta, nel conteggio ufficiale, una promessa della
              coalizione. L’etichetta di partito, in questo sito, dice solo chi l’ha
              avuta come segno riconoscibile.
            </p>
            <p>
              Non tutte le cento pesano allo stesso modo. Pagella lo scrive: una riforma
              fiscale o della giustizia non vale un bonus di settore. Il filtro
              «strutturali» serve a non far vincere il conteggio a chi ha chiuso le
              misure piccole. Non modifica il 40, il 38 e il 22.
            </p>
            <p>
              Il governo guidato da Giorgia Meloni si è insediato il 22 ottobre 2022 ed è
              ancora in carica: il Consiglio dei ministri n. 202 si è riunito l’11
              dicembre 2026. Nel conto di Pagella la legislatura chiude nel 2027. Questo
              bilancio non aggiorna le schede oltre il 21 ottobre 2026, perché dopo quella
              data non c’è una nuova riconta pubblica delle cento promesse.
            </p>
          </div>
          <ul className="mt-8 max-w-2xl space-y-3 text-sm leading-relaxed">
            <li>
              <a
                className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
                href={OFFICIAL.sourceUrl}
              >
                Pagella Politica, Promessometro, 21 ottobre 2026
              </a>
            </li>
            <li>
              <a
                className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
                href="https://www.quotidiano.net/politica/cosa-ha-fatto-e-cosa-no-il-governo-meloni-finora-realizzate-40-promesse-su-100-ecco-quali-079cfd78"
              >
                Quotidiano Nazionale, l’elenco delle promesse, 21 ottobre 2026
              </a>
            </li>
            <li>
              <a
                className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
                href="https://www.quotidiano.net/politica/quattro-anni-di-governo-meloni-lesecutivo-celebra-i-successi-ma-i-dati-dicono-altro-a3ec0b8b"
              >
                Quotidiano Nazionale, rivendicazioni e dati, 22 ottobre 2026
              </a>
            </li>
            <li>
              <a
                className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
                href="https://www.governo.it/en/node/33276"
              >
                Governo, comunicato del Consiglio dei ministri n. 202, 11 dicembre 2026
              </a>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}

function ScoreButton({
  value,
  label,
  hint,
  active,
  onClick,
  tone,
}: {
  value: number;
  label: string;
  hint: string;
  active: boolean;
  onClick: () => void;
  tone: "ink" | "muted" | "accent";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={clsx("border-b-2 pb-3 text-left", active ? "border-ink" : "border-transparent")}
    >
      <span
        className={clsx(
          "block font-display text-5xl leading-none tabular-nums sm:text-6xl",
          tone === "accent" && "text-accent",
          tone === "muted" && "text-muted",
          tone === "ink" && "text-ink",
        )}
      >
        {value}
      </span>
      <span className="mt-3 block text-sm leading-snug">{label}</span>
      <span className="mt-1 block text-xs leading-snug text-muted">{hint}</span>
    </button>
  );
}

function Mosaic() {
  const cells = [
    ...Array.from({ length: OFFICIAL.mantenute }, () => "mantenuta" as const),
    ...Array.from({ length: OFFICIAL.inCorso }, () => "in-corso" as const),
    ...Array.from({ length: OFFICIAL.nonMantenute }, () => "non-mantenuta" as const),
  ];
  return (
    <figure>
      <figcaption className="text-xs tracking-widest text-muted uppercase">
        Le cento, in fila. Non è l’ordine del programma.
      </figcaption>
      <div className="mt-3 grid grid-cols-10 gap-1" aria-hidden="true">
        {cells.map((kind, index) => (
          <span
            key={`${kind}-${index}`}
            className={clsx(
              "aspect-square",
              kind === "mantenuta" && "bg-ink",
              kind === "in-corso" && "border border-ink/40 bg-transparent",
              kind === "non-mantenuta" && "bg-accent",
            )}
          />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
        <li className="flex items-center gap-2">
          <span className="inline-block size-3 bg-ink" aria-hidden />
          Mantenuta
        </li>
        <li className="flex items-center gap-2">
          <span className="inline-block size-3 border border-ink/40" aria-hidden />
          In corso
        </li>
        <li className="flex items-center gap-2">
          <span className="inline-block size-3 bg-accent" aria-hidden />
          Non mantenuta
        </li>
      </ul>
    </figure>
  );
}

function FilterChip({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={clsx(
        "min-h-11 px-3 text-sm",
        on ? "bg-ink text-paper" : "border border-ink/20 bg-card text-ink",
      )}
    >
      {children}
    </button>
  );
}

function Sheet({ item }: { item: PromiseItem }) {
  const note = LETTURE[item.id];
  return (
    <article className="border border-ink/15 bg-card p-5 sm:p-6">
      <p
        className={clsx(
          "text-xs tracking-widest uppercase",
          item.status === "non-mantenuta" ? "text-accent" : "text-muted",
        )}
      >
        {STATUS_LABEL[item.status]}
        {" · "}
        {item.weight === "strutturale" ? "Impegno strutturale" : "Misura di settore"}
      </p>
      <h2 className="mt-3 font-display text-3xl leading-tight">{item.title}</h2>
      <p className="mt-2 text-sm text-muted">
        {item.chapter}
        {" · "}
        {item.sponsor === "Programma comune"
          ? "Programma comune, senza bandiera di un solo partito"
          : `Programma comune · bandiera di ${item.sponsor}`}
      </p>
      <div className="mt-6 grid gap-6">
        <div>
          <h3 className="text-xs tracking-widest text-muted uppercase">Che cosa c’era scritto</h3>
          <p className="mt-2 text-base leading-relaxed">{item.promise}</p>
        </div>
        <div>
          <h3 className="text-xs tracking-widest text-muted uppercase">Che cosa risulta</h3>
          <p className="mt-2 text-base leading-relaxed">{item.facts}</p>
        </div>
        {note?.prima ? (
          <div>
            <h3 className="text-xs tracking-widest text-muted uppercase">Un anno prima</h3>
            <p className="mt-2 text-base leading-relaxed">{note.prima}</p>
          </div>
        ) : null}
        <div>
          <h3 className="text-xs tracking-widest text-accent uppercase">La lettura</h3>
          <p className="mt-2 text-base leading-relaxed">
            {note?.lettura ??
              "Le fonti pubblicano l’esito, non il dispositivo. «Mantenuta» significa che la voce risulta tradotta in un provvedimento definitivo. Non misura l’effetto su chi dovrebbe beneficiarne, e non pesa come una riforma fiscale o della giustizia."}
          </p>
        </div>
        {note?.resta ? (
          <div>
            <h3 className="text-xs tracking-widest text-muted uppercase">Che cosa non chiude</h3>
            <p className="mt-2 text-base leading-relaxed">{note.resta}</p>
          </div>
        ) : null}
      </div>
      <p className="mt-6 border-t border-ink/15 pt-4 text-sm leading-relaxed text-muted">
        {item.basis === "pagella"
          ? "Citata nel testo di Pagella Politica."
          : "Nella ricostruzione giornalistica del Promessometro, non nel corpo dell’articolo di Pagella."}{" "}
        <a
          href={item.sourceUrl}
          className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
        >
          {item.source}
        </a>
      </p>
    </article>
  );
}

function EmptySheet() {
  return (
    <div className="border border-ink/15 bg-card p-6">
      <p className="font-display text-2xl">Nessuna scheda</p>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Allarga i filtri: molte voci di settore sono nascoste finché è attivo «Solo
        strutturali».
      </p>
    </div>
  );
}
