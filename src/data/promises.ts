export type Status = "mantenuta" | "in-corso" | "non-mantenuta";

export type Weight = "strutturale" | "settoriale";

export type Sponsor =
  | "Programma comune"
  | "Fratelli d'Italia"
  | "Lega"
  | "Forza Italia";

export type Basis = "pagella" | "ricostruzione";

export type PromiseItem = {
  id: string;
  title: string;
  chapter: string;
  status: Status;
  weight: Weight;
  sponsor: Sponsor;
  basis: Basis;
  promise: string;
  facts: string;
  source: string;
  sourceUrl: string;
};

export const OFFICIAL = {
  total: 100,
  mantenute: 40,
  inCorso: 38,
  nonMantenute: 22,
  asOf: "21 ottobre 2026",
  program: "Programma comune di Fratelli d’Italia, Lega, Forza Italia e Noi Moderati",
  election: "25 settembre 2022",
  sourceName: "Pagella Politica, Promessometro",
  sourceUrl:
    "https://pagellapolitica.it/articoli/promessometro-promesse-quattro-anni-governo-meloni",
} as const;

export const PAGELLA =
  "https://pagellapolitica.it/articoli/promessometro-promesse-quattro-anni-governo-meloni";

export const QN_LISTA =
  "https://www.quotidiano.net/politica/cosa-ha-fatto-e-cosa-no-il-governo-meloni-finora-realizzate-40-promesse-su-100-ecco-quali-079cfd78";

export const QN_DATI =
  "https://www.quotidiano.net/politica/quattro-anni-di-governo-meloni-lesecutivo-celebra-i-successi-ma-i-dati-dicono-altro-a3ec0b8b";

export const STATUS_LABEL: Record<Status, string> = {
  mantenuta: "Mantenuta",
  "in-corso": "In corso",
  "non-mantenuta": "Non mantenuta",
};

/** Capitoli del programma secondo Pagella, senza percentuali: non le ha pubblicate. */
export const CHAPTER_BANDS = [
  {
    band: "Più avanti",
    note: "Oltre la metà delle promesse principali risultano mantenute.",
    chapters: ["Made in Italy", "Agricoltura", "Energia", "Sport", "Lavoro ed economia"],
  },
  {
    band: "A metà strada",
    note: "Circa un terzo risulta mantenuto.",
    chapters: ["Politica estera", "Fisco", "Istruzione"],
  },
  {
    band: "Più in ritardo",
    note: "Meno di un quarto risulta mantenuto.",
    chapters: ["Sanità", "Riforme e giustizia", "Ambiente"],
  },
] as const;

export const CLAIMS = [
  {
    id: "occupazione",
    topic: "Lavoro",
    claim:
      "Nel bilancio dei quattro anni diffuso dalla maggioranza: +1,4 milioni di posti stabili, 24,4 milioni di occupati, disoccupazione dall’8,1% al 5,6%, tasso di occupazione dal 60,1% al 63%.",
    check:
      "Il calo della disoccupazione è nei dati citati dal monitoraggio. A fine 2025, però, le retribuzioni reali erano ancora dell’8,6% sotto il livello del 2019. Più occupati non significa potere d’acquisto recuperato.",
  },
  {
    id: "fisco-claim",
    topic: "Fisco",
    claim:
      "Il governo mette in conto il taglio strutturale del cuneo fiscale e l’accorpamento delle aliquote Irpef.",
    check:
      "Quei due provvedimenti ci sono, e Pagella li conta come promesse mantenute. La pressione fiscale è un’altra promessa: 42,9% del Pil nel 2025 (42,2% nel 2024) e 43,5% nel secondo trimestre 2026. I benefici in busta paga non riguardano tutti i lavoratori.",
  },
  {
    id: "ponte-claim",
    topic: "Ponte sullo Stretto",
    claim:
      "La maggioranza indica il progetto come approvato in via definitiva e inserito in un piano di opere pubbliche da 256 miliardi.",
    check:
      "Pagella la classifica tra le non mantenute: iter fermo tra rilievi del comitato scientifico e richieste del Ministero dell’Ambiente. Con la legislatura che chiude entro il 2027, l’avvio dei cantieri non è considerato realistico.",
  },
  {
    id: "migranti-claim",
    topic: "Immigrazione",
    claim:
      "Si rivendica un calo degli sbarchi irregolari, indicato nell’ordine del 70%, e l’apertura dei centri in Albania.",
    check:
      "La riduzione degli sbarchi, nel monitoraggio, resta un impegno in corso. La promessa scritta era un’altra: hotspot extra-europei gestiti dall’Unione europea. I due centri albanesi sono a gestione italiana, con un costo riportato vicino ai 700 milioni e con ostacoli giudiziari.",
  },
  {
    id: "nato-claim",
    topic: "Difesa",
    claim:
      "Obiettivo Nato del 2% del Pil entro il 2025, con un percorso verso il 5% entro il 2035.",
    check:
      "Qui rivendicazione e monitoraggio coincidono: Pagella segna l’impegno come mantenuto.",
  },
] as const;

const pagella = "Pagella Politica, Promessometro, 21 ottobre 2026";
const qn = "Quotidiano Nazionale sul Promessometro di Pagella Politica, 21 ottobre 2026";

export const PROMISES: PromiseItem[] = [
  {
    id: "pressione-fiscale",
    title: "Abbassare la pressione fiscale",
    chapter: "Fisco",
    status: "non-mantenuta",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "pagella",
    promise:
      "Ridurre il carico fiscale complessivo su famiglie, imprese e lavoratori autonomi.",
    facts:
      "La pressione fiscale è salita al 42,9% del Pil nel 2025, 0,7 punti sopra il 2024, e al 43,5% nel secondo trimestre 2026. Pagella tiene questa promessa distinta dal cuneo e dalla riforma Irpef, che invece risultano fatti.",
    source: pagella,
    sourceUrl: PAGELLA,
  },
  {
    id: "potere-acquisto",
    title: "Tutela del potere d’acquisto",
    chapter: "Lavoro ed economia",
    status: "non-mantenuta",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise:
      "Tutelare il potere d’acquisto di famiglie, lavoratori e pensionati davanti all’inflazione.",
    facts:
      "Nel 2024 e nel 2025 le retribuzioni reali hanno recuperato solo in parte la caduta del 2023. A fine 2025 il potere d’acquisto delle retribuzioni era ancora dell’8,6% sotto il 2019. La carta Dedicata a te è stata rinnovata; il trimestre anti-inflazione del 2023 è rimasto un intervento temporaneo. Nella ricostruzione del Promessometro la promessa risulta non mantenuta.",
    source: qn,
    sourceUrl: QN_DATI,
  },
  {
    id: "cuneo-fiscale",
    title: "Taglio del cuneo fiscale, in via strutturale",
    chapter: "Fisco",
    status: "mantenuta",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "pagella",
    promise:
      "Ridurre il cuneo fiscale a beneficio di imprese e lavoratori, non come misura temporanea.",
    facts:
      "Il taglio è stato reso strutturale per i lavoratori dipendenti. Non copre tutta la platea: premi, fringe benefit e altre agevolazioni restano selettivi. Nel conto di Pagella la promessa risulta comunque mantenuta.",
    source: pagella,
    sourceUrl: PAGELLA,
  },
  {
    id: "riforma-irpef",
    title: "Riforma dell’Irpef",
    chapter: "Fisco",
    status: "mantenuta",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "pagella",
    promise: "Riformare il fisco, accorpando le aliquote Irpef.",
    facts:
      "La riforma è stata varata. Non va letta come un alleggerimento del prelievo complessivo: quello è misurato dalla pressione fiscale, classificata a parte come non mantenuta.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "flat-tax-100",
    title: "Flat tax fino a 100 mila euro",
    chapter: "Fisco",
    status: "non-mantenuta",
    weight: "strutturale",
    sponsor: "Lega",
    basis: "pagella",
    promise:
      "Estendere la flat tax ai lavoratori autonomi con ricavi fino a 100 mila euro.",
    facts:
      "La soglia non è stata estesa. Pagella la segna tra le promesse non mantenute. Nel programma era una delle bandiere fiscali della Lega, dentro un testo però firmato da tutta la coalizione.",
    source: pagella,
    sourceUrl: PAGELLA,
  },
  {
    id: "flat-incrementale",
    title: "Flat tax sull’incremento di reddito",
    chapter: "Fisco",
    status: "non-mantenuta",
    weight: "strutturale",
    sponsor: "Lega",
    basis: "ricostruzione",
    promise:
      "Tassare in modo agevolato l’incremento di reddito rispetto agli anni precedenti.",
    facts:
      "Nella ricostruzione del Promessometro la misura risulta non attuata.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "pace-fiscale",
    title: "Pace fiscale",
    chapter: "Fisco",
    status: "mantenuta",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "pagella",
    promise:
      "Agevolazioni per i contribuenti in debito con l’erario, nella forma della pace fiscale e del saldo e stralcio.",
    facts:
      "I provvedimenti sono stati varati. Pagella conta l’impegno tra i mantenuti.",
    source: pagella,
    sourceUrl: PAGELLA,
  },
  {
    id: "no-patrimoniale",
    title: "Nessuna patrimoniale",
    chapter: "Fisco",
    status: "mantenuta",
    weight: "strutturale",
    sponsor: "Forza Italia",
    basis: "pagella",
    promise: "Non introdurre una tassa patrimoniale, né esplicita né mascherata.",
    facts:
      "Nessuna patrimoniale è stata applicata. È una bandiera storica di Forza Italia dentro il programma comune, e risulta mantenuta.",
    source: pagella,
    sourceUrl: PAGELLA,
  },
  {
    id: "iva-energia",
    title: "IVA più bassa sull’energia",
    chapter: "Fisco",
    status: "non-mantenuta",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise: "Ridurre l’IVA sui prodotti energetici.",
    facts: "Nella ricostruzione del Promessometro l’impegno risulta non mantenuto.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "iva-infanzia",
    title: "IVA più bassa su infanzia",
    chapter: "Fisco",
    status: "non-mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise: "Ridurre l’aliquota IVA su prodotti e servizi per l’infanzia.",
    facts: "Nella ricostruzione del Promessometro l’impegno risulta non mantenuto.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "contante",
    title: "Limite più alto all’uso del contante",
    chapter: "Fisco",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Lega",
    basis: "ricostruzione",
    promise: "Innalzare il tetto all’uso del denaro contante, allineandolo alla media europea.",
    facts:
      "Il tetto è stato alzato. La ricostruzione lo conta tra le promesse mantenute. Nel dibattito è una misura associata alla Lega.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "rdc",
    title: "Sostituire il reddito di cittadinanza",
    chapter: "Lavoro ed economia",
    status: "mantenuta",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise:
      "Sostituire il reddito di cittadinanza con strumenti di inclusione e con politiche attive di formazione e inserimento al lavoro.",
    facts:
      "La misura è stata sostituita. Il monitoraggio segna la promessa come mantenuta: guarda alla sostituzione dello strumento, non a un giudizio sull’efficacia dei nuovi sussidi.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "chi-piu-assume",
    title: "Chi più assume, meno paga",
    chapter: "Lavoro ed economia",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise:
      "Politiche fiscali ispirate al principio per cui chi assume di più paga meno.",
    facts:
      "Nella ricostruzione del Promessometro risulta tradotta in provvedimenti. Il dettaglio dei regimi non è ricostruito nelle sintesi pubbliche usate qui.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "decontribuzione",
    title: "Decontribuzione mirata",
    chapter: "Lavoro ed economia",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise:
      "Rafforzare la decontribuzione per il lavoro femminile, gli under 35, le persone con disabilità e le assunzioni nelle zone svantaggiate.",
    facts: "Segnata come mantenuta nella ricostruzione del Promessometro.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "tutele-autonomi",
    title: "Tutele per autonomi e professionisti",
    chapter: "Lavoro ed economia",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise: "Maggiori tutele per il lavoro autonomo e le libere professioni.",
    facts: "Segnata come mantenuta nella ricostruzione del Promessometro.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "voucher",
    title: "Estendere i voucher lavoro",
    chapter: "Lavoro ed economia",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Lega",
    basis: "ricostruzione",
    promise: "Allargare la possibilità di usare i voucher, in particolare in turismo e agricoltura.",
    facts:
      "L’estensione risulta fatta. È una misura di settore, non un giudizio sul mercato del lavoro nel suo complesso.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "credito",
    title: "Credito più facile per famiglie e imprese",
    chapter: "Lavoro ed economia",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise: "Facilitare l’accesso al credito di famiglie e imprese.",
    facts: "Segnata come mantenuta nella ricostruzione del Promessometro.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "welfare-aziendale",
    title: "Welfare aziendale defiscalizzato",
    chapter: "Lavoro ed economia",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise: "Defiscalizzare e incentivare il welfare aziendale.",
    facts: "Segnata come mantenuta nella ricostruzione del Promessometro.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "pnrr",
    title: "Rivedere il PNRR con Bruxelles",
    chapter: "Lavoro ed economia",
    status: "mantenuta",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "pagella",
    promise:
      "Rinegoziare il Piano nazionale di ripresa e resilienza con la Commissione europea.",
    facts:
      "Le revisioni sono state concordate con la Commissione. Pagella conta questo, non l’intera attuazione del Piano. Opere come le Case di comunità restano indietro e stanno in un’altra scheda.",
    source: pagella,
    sourceUrl: PAGELLA,
  },
  {
    id: "ponte",
    title: "Ponte sullo Stretto",
    chapter: "Infrastrutture",
    status: "non-mantenuta",
    weight: "strutturale",
    sponsor: "Lega",
    basis: "pagella",
    promise:
      "Collegare la rete ad alta velocità fino alla Sicilia realizzando il ponte sullo Stretto di Messina.",
    facts:
      "Il progetto è in stallo. Pesano i rilievi del comitato scientifico e le integrazioni chieste dal Ministero dell’Ambiente. Pagella lo classifica come non mantenuto: i cantieri non sono realisticamente avviabili prima della fine della legislatura. Nel governo il dossier è legato alle Infrastrutture, ministero di Matteo Salvini.",
    source: pagella,
    sourceUrl: QN_DATI,
  },
  {
    id: "appalti",
    title: "Semplificare il codice degli appalti",
    chapter: "Infrastrutture",
    status: "mantenuta",
    weight: "strutturale",
    sponsor: "Lega",
    basis: "ricostruzione",
    promise: "Semplificare il codice dei contratti pubblici.",
    facts:
      "La ricostruzione segna la semplificazione come fatta. Non equivale a dire che il ponte o le altre grandi opere siano cantierate.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "autonomia",
    title: "Autonomia differenziata",
    chapter: "Riforme",
    status: "in-corso",
    weight: "strutturale",
    sponsor: "Lega",
    basis: "pagella",
    promise: "Riconoscere forme di autonomia differenziata alle Regioni a statuto ordinario.",
    facts:
      "La legge è del giugno 2024, ma la Corte costituzionale ne ha bocciato parti rilevanti. Resta da approvare una legge delega e da definire i livelli essenziali delle prestazioni. A ottobre 2026 il governo ha approvato schemi d’intesa, solo su materie non LEP, con Liguria, Piemonte, Lombardia e Veneto. È la bandiera della Lega: aperta, non chiusa.",
    source: pagella,
    sourceUrl: PAGELLA,
  },
  {
    id: "elezione-pdr",
    title: "Elezione diretta del presidente della Repubblica",
    chapter: "Riforme",
    status: "non-mantenuta",
    weight: "strutturale",
    sponsor: "Fratelli d'Italia",
    basis: "pagella",
    promise:
      "Eleggere direttamente il presidente della Repubblica. Era il presidenzialismo scritto nel programma.",
    facts:
      "La riforma promessa, l’elezione diretta del presidente della Repubblica, non è stata fatta. Al suo posto il governo ha proposto il premierato. Pagella, il 21 ottobre 2026, lo dà per fermo alla Camera e non chiudibile in questa legislatura. L’8 ottobre 2026 la Camera ha approvato in via definitiva un atto diverso: la legge elettorale Stabilicum, con il premio di maggioranza. Non è la riforma costituzionale, e non va confusa con il referendum sulla giustizia del marzo 2026.",
    source: pagella,
    sourceUrl: PAGELLA,
  },
  {
    id: "giustizia-costituzionale",
    title: "Riforma costituzionale della giustizia",
    chapter: "Riforme",
    status: "non-mantenuta",
    weight: "strutturale",
    sponsor: "Fratelli d'Italia",
    basis: "pagella",
    promise:
      "Separare le carriere dei magistrati e riformare il Consiglio superiore della magistratura.",
    facts:
      "Il Parlamento ha approvato la riforma. Il referendum del marzo 2026 l’ha bocciata. Per il criterio del Promessometro — un provvedimento definitivo che resta in vigore — la promessa non è mantenuta.",
    source: pagella,
    sourceUrl: PAGELLA,
  },
  {
    id: "processo",
    title: "Riforma del processo civile e penale",
    chapter: "Riforme",
    status: "in-corso",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "pagella",
    promise:
      "Garantire tempi ragionevoli, efficienza delle procedure, stop ai processi mediatici e tutela della reputazione.",
    facts:
      "Pagella la tiene distinta dalla riforma costituzionale bocciata in referendum e la classifica ancora in corso.",
    source: pagella,
    sourceUrl: PAGELLA,
  },
  {
    id: "diritto-penale",
    title: "Riforma del diritto penale",
    chapter: "Riforme",
    status: "in-corso",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise:
      "Razionalizzare le pene e renderle effettive, riformare il diritto penale dell’economia, intervenire su precetti e sanzioni.",
    facts:
      "Nella ricostruzione del Promessometro l’impegno è in una fase ancora aperta, non chiuso da un assetto definitivo.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "sbarchi",
    title: "Controllo delle frontiere e degli sbarchi",
    chapter: "Immigrazione",
    status: "in-corso",
    weight: "strutturale",
    sponsor: "Lega",
    basis: "ricostruzione",
    promise:
      "Difendere i confini nazionali ed europei, in linea con il Patto UE su migrazione e asilo, e fermare gli sbarchi.",
    facts:
      "Nel corso del mandato gli sbarchi sono diminuiti, e la maggioranza indica un calo nell’ordine del 70%. Il monitoraggio non chiude la promessa: la classifica ancora in corso. Non va confusa con gli hotspot a gestione europea, che sono un impegno diverso e non mantenuto.",
    source: qn,
    sourceUrl: QN_DATI,
  },
  {
    id: "hub-migranti",
    title: "Centri per i migranti gestiti dall’Unione europea",
    chapter: "Immigrazione",
    status: "non-mantenuta",
    weight: "strutturale",
    sponsor: "Fratelli d'Italia",
    basis: "pagella",
    promise:
      "Creare, fuori dall’Unione europea, centri per esaminare le domande d’asilo gestiti dalle istituzioni europee.",
    facts:
      "Sono stati aperti due centri in Albania, a gestione italiana e non europea. Il costo riportato è vicino ai 700 milioni di euro. Efficacia contestata e rilievi dei tribunali. Il regolamento UE sugli hub in Paesi terzi non prevede la gestione diretta dell’Unione nel modo scritto nel programma. Pagella: non mantenuta.",
    source: pagella,
    sourceUrl: PAGELLA,
  },
  {
    id: "decreti-sicurezza",
    title: "Decreti su immigrazione, microcriminalità e manifestazioni",
    chapter: "Sicurezza",
    status: "mantenuta",
    weight: "strutturale",
    sponsor: "Fratelli d'Italia",
    basis: "pagella",
    promise:
      "Intervenire per decreto su immigrazione, microcriminalità e ordine delle manifestazioni pubbliche.",
    facts:
      "Pagella conta i decreti sicurezza tra le promesse mantenute, compreso un decreto-legge approvato il 20 ottobre 2026. È un giudizio sull’esistenza dei provvedimenti, non una valutazione dei loro effetti sulle libertà civili o sui reati.",
    source: pagella,
    sourceUrl: PAGELLA,
  },
  {
    id: "organico-forze",
    title: "Più organico per forze dell’ordine e vigili del fuoco",
    chapter: "Sicurezza",
    status: "mantenuta",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise: "Adeguare organici e dotazioni di polizia e vigili del fuoco.",
    facts:
      "Segnata come mantenuta. Nel documento della maggioranza, riportato dalla stampa, si rivendicano nuove assunzioni (oltre 42 mila agenti e circa 6.100 unità operative): è una cifra del governo, non una riconta indipendente di questo bilancio.",
    source: qn,
    sourceUrl: QN_DATI,
  },
  {
    id: "baby-gang",
    title: "Contrasto a baby gang e microcriminalità",
    chapter: "Sicurezza",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Fratelli d'Italia",
    basis: "ricostruzione",
    promise: "Contrastare baby gang e microcriminalità.",
    facts:
      "Segnata come mantenuta in quanto tradotta in norme. Non è una misura del numero di reati.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "spaccio",
    title: "Contrasto a spaccio e droghe",
    chapter: "Sicurezza",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise: "Contrastare spaccio e diffusione delle droghe.",
    facts: "Segnata come mantenuta nella ricostruzione del Promessometro, sul piano normativo.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "decoro",
    title: "Norme più severe contro gli atti di decoro",
    chapter: "Sicurezza",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Fratelli d'Italia",
    basis: "ricostruzione",
    promise: "Inasprire le norme sugli atti contrari al decoro urbano.",
    facts: "Segnata come mantenuta. È una misura di settore, di peso diverso da una riforma costituzionale.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "nato",
    title: "Spesa per la difesa agli obiettivi Nato",
    chapter: "Esteri e difesa",
    status: "mantenuta",
    weight: "strutturale",
    sponsor: "Fratelli d'Italia",
    basis: "pagella",
    promise:
      "Rispettare gli impegni dell’Alleanza atlantica: 2% del Pil per la difesa entro il 2025, con un aumento progressivo fino al 5% entro il 2035.",
    facts:
      "Pagella segna l’impegno come mantenuto sul primo traguardo e sulla conferma della traiettoria. Il 5% è una scadenza del 2035, fuori da questa legislatura.",
    source: pagella,
    sourceUrl: PAGELLA,
  },
  {
    id: "ucraina",
    title: "Sostegno all’Ucraina",
    chapter: "Esteri e difesa",
    status: "mantenuta",
    weight: "strutturale",
    sponsor: "Fratelli d'Italia",
    basis: "pagella",
    promise: "Sostenere l’Ucraina di fronte all’invasione russa.",
    facts:
      "Al monitoraggio di ottobre 2026 Pagella la conta tra le promesse mantenute. È una linea associata a Giorgia Meloni e a Forza Italia, più controversa dentro la Lega: il bilancio non riclassifica la scheda in assenza di un aggiornamento del Promessometro.",
    source: pagella,
    sourceUrl: PAGELLA,
  },
  {
    id: "sanita-prossimita",
    title: "Sanità di prossimità e più personale",
    chapter: "Sanità",
    status: "in-corso",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "pagella",
    promise:
      "Sviluppare la medicina territoriale e predittiva e aumentare l’organico di medici e operatori.",
    facts:
      "A fine 2025 era operativa solo una minima parte delle Case di comunità finanziate. La legge di bilancio 2026 stanzia 450 milioni per il personale. Pagella lascia la promessa in corso: risultati parziali, non l’assetto territoriale promesso.",
    source: pagella,
    sourceUrl: QN_LISTA,
  },
  {
    id: "liste-attesa",
    title: "Abbattere le liste d’attesa",
    chapter: "Sanità",
    status: "in-corso",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "pagella",
    promise:
      "Ripristinare prestazioni e screening e ridurre i tempi delle liste d’attesa.",
    facts:
      "Un decreto-legge è stato approvato nel 2024. Pagella non registra ancora effetti misurabili per i pazienti e tiene l’impegno in corso.",
    source: pagella,
    sourceUrl: PAGELLA,
  },
  {
    id: "ticket",
    title: "Più prestazioni senza ticket",
    chapter: "Sanità",
    status: "non-mantenuta",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise: "Estendere le prestazioni medico-sanitarie esenti da ticket.",
    facts: "Nella ricostruzione del Promessometro l’estensione non risulta fatta.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "piano-oncologico",
    title: "Revisione del Piano oncologico nazionale",
    chapter: "Sanità",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise: "Rivedere il Piano oncologico nazionale.",
    facts:
      "Segnata come mantenuta. Sta nel capitolo sanità, che nel complesso Pagella indica tra i più in ritardo: una revisione di piano non chiude liste d’attesa e medicina territoriale.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "scuole-tecniche",
    title: "Scuole tecniche e professionali",
    chapter: "Istruzione",
    status: "mantenuta",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise:
      "Valorizzare l’istruzione tecnica e professionale in funzione del lavoro.",
    facts:
      "È stato introdotto il modello formativo 4+2. Nel 2026 gli istituti tecnici e professionali sono stati ridenominati licei tecnologici e professionali. La ricostruzione segna la promessa come mantenuta.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "precariato-docenti",
    title: "Chiudere il precariato dei docenti",
    chapter: "Istruzione",
    status: "in-corso",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise:
      "Un piano per eliminare il precariato del personale docente, con investimento in formazione e aggiornamento.",
    facts: "Risulta avviato e non chiuso. Classificazione: in corso.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "ricerca",
    title: "Ricerca ai livelli europei",
    chapter: "Istruzione",
    status: "non-mantenuta",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise: "Allineare gli investimenti in ricerca ai parametri europei.",
    facts:
      "L’Italia è all’1,4% del Pil, la media Ue al 2,3%. La distanza non è stata colmata. Promessa non mantenuta.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "prestito-onore",
    title: "Prestito d’onore per l’università",
    chapter: "Istruzione",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise: "Reintrodurre e rafforzare il prestito d’onore per gli studenti universitari.",
    facts:
      "Il prestito è stato rilanciato: finanziamenti agevolati fino a 70.000 euro, senza garanzie né Isee, secondo la ricostruzione giornalistica.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "estero-giovani",
    title: "Esperienze all’estero per diplomati e laureati",
    chapter: "Istruzione",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise:
      "Potenziare i finanziamenti per esperienze formative e di lavoro all’estero.",
    facts: "Segnata come mantenuta nella ricostruzione del Promessometro.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "stem",
    title: "Più corsi universitari STEM",
    chapter: "Istruzione",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise: "Incentivare i corsi universitari per le professioni scientifiche e tecniche.",
    facts: "Segnata come mantenuta nella ricostruzione del Promessometro.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "assegno-unico",
    title: "Aumentare l’assegno unico",
    chapter: "Famiglia",
    status: "mantenuta",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "pagella",
    promise: "Aumentare l’assegno unico e universale, in particolare per le famiglie numerose.",
    facts: "L’aumento per le famiglie numerose risulta disposto. Pagella: promessa mantenuta.",
    source: pagella,
    sourceUrl: PAGELLA,
  },
  {
    id: "natalita",
    title: "Piano per la natalità e asili nido",
    chapter: "Famiglia",
    status: "mantenuta",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise:
      "Un piano per la natalità con asili nido gratuiti, nidi aziendali e ludoteche.",
    facts:
      "La ricostruzione segna un piano come adottato. Resta non mantenuto, in un’altra scheda, l’allineamento della spesa pubblica per infanzia e famiglia alla media europea.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "spesa-famiglia",
    title: "Spesa per infanzia e famiglia alla media Ue",
    chapter: "Famiglia",
    status: "non-mantenuta",
    weight: "strutturale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise: "Portare la spesa pubblica per infanzia e famiglia alla media europea.",
    facts:
      "Nel 2025 l’Italia è all’1,68% del Pil, la media Ue al 2,41%. Promessa non mantenuta.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "genitori-separati",
    title: "Sostegno ai genitori separati",
    chapter: "Famiglia",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "pagella",
    promise: "Sostenere i genitori separati o divorziati in difficoltà, anche sull’affitto.",
    facts: "Pagella cita il bonus affitto tra le promesse mantenute.",
    source: pagella,
    sourceUrl: PAGELLA,
  },
  {
    id: "mutuo-giovani",
    title: "Mutuo prima casa per le giovani coppie",
    chapter: "Famiglia",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise: "Agevolare il mutuo per la prima casa delle giovani coppie.",
    facts:
      "Il fondo di garanzia è stato rifinanziato fino al 31 dicembre 2027, con un ripristino parziale dei crediti d’imposta. Segnata come mantenuta.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "pozzi-gas",
    title: "Nuovi pozzi di gas naturale",
    chapter: "Energia",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise:
      "Usare le risorse nazionali anche riattivando e realizzando pozzi di gas naturale.",
    facts:
      "Segnata come mantenuta. Pagella indica l’energia tra i capitoli più avanti del programma: questa scheda è una delle ragioni, non un bilancio climatico.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "rinnovabili",
    title: "Più energia rinnovabile",
    chapter: "Energia",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise: "Aumentare la produzione di energia da fonti rinnovabili.",
    facts:
      "Segnata come mantenuta nella ricostruzione. Le sintesi usate qui non pubblicano il dato di produzione aggiuntiva: lo stato riguarda il provvedimento, non una quota sul consumo.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "acque",
    title: "Piano per la qualità delle acque",
    chapter: "Ambiente",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise:
      "Un piano straordinario per la qualità delle acque marine e interne.",
    facts:
      "Segnata come mantenuta. Il capitolo Ambiente, nel complesso, è comunque tra quelli che Pagella indica più in ritardo: un piano non esaurisce il capitolo.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "nutriscore",
    title: "Contrasto a Nutri-score e Italian sounding",
    chapter: "Agricoltura",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Fratelli d'Italia",
    basis: "ricostruzione",
    promise:
      "Contrastare il sistema di etichettatura Nutri-score e l’uso commerciale di nomi che imitano i prodotti italiani.",
    facts:
      "Segnata come mantenuta. Contribuisce al capitolo Agricoltura, che Pagella mette tra i più avanzati. È una battaglia di bandiera del dicastero agricolo, non una riforma del reddito agricolo.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "made-in-italy",
    title: "Tutela del Made in Italy",
    chapter: "Made in Italy",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Fratelli d'Italia",
    basis: "ricostruzione",
    promise: "Sostenere la tutela e la promozione del Made in Italy.",
    facts:
      "Segnata come mantenuta. È il capitolo in cui Pagella registra la quota più alta di promesse chiuse. La scheda, da sola, non quantifica export o quote di mercato.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "concorrenza-sleale",
    title: "Lotta alla concorrenza sleale",
    chapter: "Made in Italy",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise: "Contrastare la concorrenza sleale.",
    facts: "Segnata come mantenuta nella ricostruzione del Promessometro.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "turismo-digitale",
    title: "Digitalizzare turismo e cultura",
    chapter: "Cultura e turismo",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise: "Sostenere la digitalizzazione della filiera di turismo e cultura.",
    facts: "Segnata come mantenuta nella ricostruzione del Promessometro.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "abusivismo",
    title: "Contrasto all’abusivismo in turismo e cultura",
    chapter: "Cultura e turismo",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise:
      "Contrastare l’esercizio abusivo delle professioni e delle attività di turismo e cultura.",
    facts: "Segnata come mantenuta nella ricostruzione del Promessometro.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
  {
    id: "borse-sport",
    title: "Borse di studio per meriti sportivi",
    chapter: "Sport",
    status: "mantenuta",
    weight: "settoriale",
    sponsor: "Programma comune",
    basis: "ricostruzione",
    promise: "Introdurre borse di studio universitarie legate al merito sportivo.",
    facts:
      "Segnata come mantenuta. Lo Sport è tra i capitoli che Pagella indica più avanti: molte voci, come questa, pesano meno di fisco, giustizia o sanità.",
    source: qn,
    sourceUrl: QN_LISTA,
  },
];

export const CONTRASTS = [
  {
    id: "fisco",
    kicker: "Fisco",
    title: "Meno tasse in busta, prelievo più alto sul Pil",
    reading:
      "Cuneo strutturale e riforma Irpef sono provvedimenti veri. La pressione fiscale, misurata sul Pil, è salita. A parte sta il potere d’acquisto: a fine 2025 le retribuzioni reali erano ancora dell’8,6% sotto il 2019.",
    ids: ["cuneo-fiscale", "riforma-irpef", "pressione-fiscale", "potere-acquisto"],
  },
  {
    id: "confini",
    kicker: "Immigrazione",
    title: "Meno sbarchi, non i centri europei scritti nel programma",
    reading:
      "Gli arrivi sono calati e il monitoraggio lascia aperto quel capitolo. La frase del programma — hotspot fuori dall’Ue e gestiti dall’Unione — non è quella che è stata costruita in Albania.",
    ids: ["sbarchi", "hub-migranti"],
  },
  {
    id: "riforme",
    kicker: "Riforme",
    title: "Il presidenzialismo non c’è. Il premierato è fermo. La giustizia è stata bocciata",
    reading:
      "L’elezione diretta del capo dello Stato non c’è. Il premierato, che l’ha sostituita, per Pagella non è chiudibile in legislatura. L’8 ottobre 2026 è passata la legge elettorale, non la Costituzione. La separazione delle carriere è caduta al referendum di marzo.",
    ids: ["elezione-pdr", "giustizia-costituzionale"],
  },
  {
    id: "salute",
    kicker: "Sanità",
    title: "Un decreto sulle liste non è ancora un tempo di attesa più corto",
    reading:
      "Case di comunità in larga parte non operative a fine 2025, ticket non estesi, un decreto del 2024 sulle liste senza effetti misurati sui pazienti. È il capitolo che Pagella mette tra i più in ritardo.",
    ids: ["sanita-prossimita", "liste-attesa", "ticket"],
  },
] as const;

export const TRAJECTORY = {
  asOf: "21 ottobre 2025",
  sourceUrl:
    "https://pagellapolitica.it/articoli/promesse-mantenute-tradite-tre-anni-governo-meloni",
  mantenute: 22,
  inCorso: 59,
  nonMantenute: 10,
  compromesse: 9,
} as const;

export const MOVES = [
  {
    id: "ponte",
    title: "Ponte sullo Stretto",
    from: "In corso",
    to: "Non mantenuta",
    note: "Nel 2025 il progetto definitivo c’era, i lavori no. Nel 2026 i cantieri non sono più considerati possibili entro la legislatura.",
  },
  {
    id: "giustizia-costituzionale",
    title: "Separazione delle carriere",
    from: "In corso",
    to: "Non mantenuta",
    note: "Nel 2025 l’iter parlamentare era avanzato. A marzo 2026 il referendum l’ha bocciata.",
  },
  {
    id: "ucraina",
    title: "Sostegno all’Ucraina",
    from: "In corso",
    to: "Mantenuta",
    note: "Armi e aiuti economici, nel 2025 ancora aperti. Nel 2026 Pagella chiude la voce.",
  },
  {
    id: "pressione-fiscale",
    title: "Pressione fiscale",
    from: "Compromessa",
    to: "Non mantenuta",
    note: "Nel 2025 la stima per l’anno era 42,8% del Pil. Il consuntivo è 42,9%, e nel secondo trimestre 2026 si è al 43,5%.",
  },
  {
    id: "hub-migranti",
    title: "Centri in Albania",
    from: "Compromessa",
    to: "Non mantenuta",
    note: "Già nel 2025 le sentenze li avevano spostati verso il rimpatrio. Nel 2026 resta il punto: sono italiani, non europei.",
  },
  {
    id: "iva-infanzia",
    title: "IVA sull’infanzia",
    from: "Compromessa",
    to: "Non mantenuta",
    note: "Non è solo un’aliquota mai toccata: nel 2025 Pagella annota che era stata ridotta e poi rialzata.",
  },
] as const;

export type Lettura = {
  lettura: string;
  resta?: string;
  prima?: string;
};

export const LETTURE: Record<string, Lettura> = {
  "pressione-fiscale": {
    prima:
      "A ottobre 2025 era «compromessa»: tra il 2023 e il 2024 il prelievo era già salito, e la stima per il 2025 era il 42,8% del Pil.",
    lettura:
      "Il consuntivo ha confermato la direzione, non la stima al decimale: 42,9% nel 2025, 43,5% nel secondo trimestre 2026. Nel bilancio della maggioranza, riportato dalla stampa, compare la frase «tagliati 140 miliardi di tasse». Pagella non usa quella cifra. Usa il rapporto tra gettito e Pil, che è cresciuto.",
    resta: "Il cuneo e l’Irpef restano promesse diverse, e quelle risultano mantenute. Un taglio in busta paga non è un prelievo più basso sul prodotto.",
  },
  "cuneo-fiscale": {
    lettura:
      "«Strutturale» vuol dire che il taglio non è più una misura a scadenza, e che riguarda i lavoratori dipendenti. Pagella lo chiude come mantenuto e, nello stesso bilancio, scrive che i benefici non coprono tutti i lavoratori. Premi di produttività e fringe benefit restano selettivi.",
    resta: "Non è la prova che le tasse siano scese. Quella prova, nel metodo di Pagella, è la pressione fiscale.",
  },
  "riforma-irpef": {
    lettura:
      "La riforma è stata varata, con l’accorpamento delle aliquote. È un cambio di architettura dell’imposta, e per questo conta come promessa mantenuta. Da solo non dice se una famiglia paga meno di prima.",
  },
  "flat-tax-100": {
    prima:
      "A ottobre 2025 non era nel disegno di legge di bilancio per il 2026, appena presentato. Già allora risultava non mantenuta.",
    lettura:
      "La soglia dei 100 mila euro per gli autonomi non c’è stata neanche nell’anno successivo. È una bandiera della Lega dentro un programma firmato da tutta la coalizione: il conto ufficiale non la stacca dagli altri.",
  },
  "flat-incrementale": {
    lettura:
      "Era l’altra flat tax del programma: aliquota agevolata solo sull’incremento di reddito rispetto agli anni precedenti. Non risulta attuata. Va tenuta distinta da quella sui 100 mila euro, che è un’altra soglia e un altro no.",
  },
  "pace-fiscale": {
    lettura:
      "Saldo, stralcio e agevolazioni per chi è in debito con l’erario sono stati varati. «Mantenuta» descrive l’esistenza dei condoni e delle definizioni agevolate, non quanti debiti sono stati chiusi né l’effetto sul gettito.",
  },
  "no-patrimoniale": {
    lettura:
      "È una promessa negativa: non introdurre un’imposta sul patrimonio, né esplicita né mascherata. Nessuna patrimoniale risulta applicata. È la bandiera di Forza Italia, ma nel monitoraggio resta una voce del programma comune.",
  },
  "iva-energia": {
    lettura:
      "La riduzione dell’IVA sui prodotti energetici non risulta fatta. Le fonti usate qui non pubblicano l’aliquota vigente né il gettito mancato: pubblicano l’esito.",
  },
  "iva-infanzia": {
    prima:
      "Nel 2025 Pagella non la segnava come semplice inerzia. La classificava compromessa: l’aliquota era stata abbassata e poi rialzata.",
    lettura:
      "Nel conto 2026, che non usa più la voce «compromesse», rientra tra le non mantenute. Il punto analitico è il dietrofront, non un’aliquota mai toccata.",
  },
  "potere-acquisto": {
    lettura:
      "È una promessa distinta dal cuneo. Più occupati e un taglio in busta paga non chiudono questa voce. Le retribuzioni reali hanno recuperato qualcosa nel 2024 e nel 2025, dopo il crollo del 2023, ma a fine 2025 erano ancora dell’8,6% sotto il 2019.",
    resta: "La carta Dedicata a te, rinnovata, e il trimestre anti-inflazione del 2023, rimasto temporaneo, non bastano al monitoraggio per segnarla mantenuta.",
  },
  rdc: {
    lettura:
      "«Mantenuta» qui ha un significato stretto: il reddito di cittadinanza è stato sostituito dall’assegno di inclusione e dal supporto per la formazione e il lavoro. Non è un giudizio sull’efficacia.",
    resta: "La ricostruzione del bilancio di quattro anni segnala che alcune categorie sono rimaste senza le forme di sostegno precedenti. Il voto di Pagella non entra in quel merito.",
  },
  pnrr: {
    prima:
      "Nel 2025 Pagella teneva due voci separate. La revisione concordata con la Commissione era mantenuta, senza perdita di fondi. La spesa rispetto al cronoprogramma era non mantenuta.",
    lettura:
      "Nel 2026 il titolo che risulta chiuso è la revisione, non l’idea che il Piano sia tutto speso. Obiettivi e risorse sono stati ridefiniti con Bruxelles. Le Case di comunità, finanziate dentro il PNRR, a fine 2025 erano in larga parte non operative: stanno in un’altra scheda, ancora aperta.",
  },
  ponte: {
    prima:
      "A ottobre 2025 era in corso. Il progetto definitivo risultava approvato. I lavori non erano iniziati.",
    lettura:
      "Un anno dopo Pagella la sposta tra le non mantenute. Non risulta un voto che abbia cancellato l’opera: risultano i rilievi del comitato scientifico, le integrazioni chieste dal Ministero dell’Ambiente e i tempi. Con la legislatura che chiude nel 2027, l’avvio dei cantieri non è considerato realistico. La maggioranza, nel proprio bilancio, la conta invece dentro un piano di opere da 256 miliardi.",
  },
  autonomia: {
    lettura:
      "C’è una legge, del giugno 2024, e non c’è la riforma. La Corte costituzionale ne ha bocciato parti, e manca la delega sui livelli essenziali delle prestazioni. Gli schemi d’intesa dell’ottobre 2026 con Liguria, Piemonte, Lombardia e Veneto coprono solo materie non LEP e devono ancora passare dal Parlamento. Per questo la voce resta in corso, ed è la bandiera della Lega.",
  },
  "elezione-pdr": {
    prima:
      "Già nel 2025 Pagella la segnava compromessa, non in ritardo: il governo stava scrivendo l’elezione diretta del presidente del Consiglio, mentre il programma impegnava all’elezione diretta del presidente della Repubblica.",
    lettura:
      "Sono tre atti, non uno. La promessa (presidenzialismo) non è stata fatta. Il sostituto (premierato) al 21 ottobre 2026 è fermo e, per Pagella, non chiudibile in legislatura. Ciò che la Camera ha approvato l’8 ottobre 2026 è la legge elettorale Stabilicum. Un premio di maggioranza non è una modifica della Costituzione.",
  },
  "giustizia-costituzionale": {
    prima: "A ottobre 2025 era ancora in corso: l’iter sulla separazione delle carriere era in fase avanzata.",
    lettura:
      "Il Parlamento l’ha poi approvata. Il referendum del marzo 2026 l’ha bocciata. Per il criterio del Promessometro conta un provvedimento che resta in vigore. Una riforma passata dalle Camere e respinta dagli elettori è non mantenuta.",
  },
  processo: {
    prima: "Nel 2025 Pagella parlava di una fase già avanzata, sia sul civile sia sul penale.",
    lettura:
      "Avanzata non vuol dire chiusa. A ottobre 2026 il processo civile e penale è ancora in transizione, tenuto distinto dalla riforma costituzionale bocciata in referendum. Anche la riforma del diritto penale — pene, reati economici, sanzioni — resta in corso.",
  },
  "diritto-penale": {
    lettura:
      "Razionalizzare le pene e renderle effettive è un impegno diverso dai decreti sicurezza, che invece risultano fatti. Qui il monitoraggio non vede un assetto definitivo.",
  },
  sbarchi: {
    lettura:
      "La maggioranza rivendica un calo degli sbarchi irregolari nell’ordine del 70%. Pagella non chiude la voce: controllo delle frontiere e contrasto degli sbarchi restano in corso. Un calo durante il mandato non è la fine del fenomeno.",
    resta: "Non va sommata alla scheda sugli hotspot. Quella prometteva centri extra-europei gestiti dall’Unione, ed è non mantenuta.",
  },
  "hub-migranti": {
    prima:
      "Nel 2025 era compromessa. Pagella annotava che le sentenze avevano trasformato i centri albanesi in centri di rimpatrio, non di accoglienza rapida.",
    lettura:
      "La frase del programma chiedeva hotspot fuori dall’Unione e gestiti dalle istituzioni europee. I due centri in Albania sono a gestione italiana. Il costo riportato è vicino ai 700 milioni di euro, i transiti sono incerti, i tribunali ordinari li hanno fermati più volte. Nel 2026 la voce è non mantenuta.",
  },
  "decreti-sicurezza": {
    lettura:
      "I decreti ci sono, compreso quello del 20 ottobre 2026 su immigrazione, microcriminalità e manifestazioni. «Mantenuta» certifica gli atti, non l’andamento dei reati e non l’effetto sulle manifestazioni.",
  },
  nato: {
    lettura:
      "Il 2% del Pil entro il 2025 è la scadenza già passata, e Pagella la dà per rispettata. Il 5% entro il 2035 è una traiettoria fuori da questa legislatura: mantenerla oggi significa aver confermato il percorso, non aver già speso quella quota.",
  },
  ucraina: {
    prima: "Nel 2025 era in corso: invio di armi e aiuti economici, non ancora chiuso come impegno compiuto.",
    lettura:
      "Nel 2026 Pagella la segna mantenuta. È la linea associata a Giorgia Meloni. Dentro la coalizione la Lega è stata la voce più restia: il monitoraggio, fermo al 21 ottobre, non riapre la scheda per i dissensi successivi.",
  },
  "sanita-prossimita": {
    lettura:
      "Due fatti stanno insieme e non si cancellano. La legge di bilancio 2026 stanzia 450 milioni per il personale sanitario, e il governo ha previsto assunzioni. A fine 2025, però, solo una minima parte delle Case di comunità risultava operativa. La promessa era la medicina territoriale, non una voce di manovra.",
  },
  "liste-attesa": {
    lettura:
      "Il decreto-legge è del 2024. Pagella non registra effetti misurabili sui tempi dei pazienti e per questo non chiude la voce. Un atto pubblicato in Gazzetta non è, nel suo metodo, un’attesa più corta.",
  },
  ticket: {
    lettura:
      "L’estensione delle prestazioni esenti da ticket non risulta fatta. Sta nel capitolo che Pagella indica tra i più in ritardo, insieme alle Case di comunità e alle liste.",
  },
  ricerca: {
    prima: "Era già non mantenuta nel bilancio di ottobre 2025.",
    lettura:
      "L’Italia è all’1,4% del Pil, la media europea al 2,3%. Non è un decreto in ritardo: è la distanza tra la quota promessa e la quota spesa, rimasta aperta per tutto l’anno successivo.",
  },
  "scuole-tecniche": {
    lettura:
      "Il modello 4+2 è stato introdotto e, nel 2026, tecnici e professionali sono stati ridenominati licei tecnologici e professionali. «Mantenuta» riguarda questo riordino. Non dice quanti iscritti abbia spostato verso il lavoro.",
  },
  "assegno-unico": {
    lettura:
      "L’aumento per le famiglie numerose risulta disposto, ed era già contato come mantenuto nel bilancio 2025. Non allinea, da solo, la spesa italiana per infanzia e famiglia alla media europea: quella è un’altra scheda, non mantenuta.",
  },
  natalita: {
    lettura:
      "Il monitoraggio segna un piano per la natalità come adottato, nidi compresi nel testo della promessa. È un giudizio sull’esistenza del piano.",
    resta: "La spesa pubblica per infanzia e famiglia, nel 2025, è all’1,68% del Pil contro il 2,41% della media Ue.",
  },
  "spesa-famiglia": {
    lettura:
      "Misura il complesso della spesa, non il singolo assegno. 1,68% contro 2,41%: l’allineamento promesso non c’è, anche con assegno unico e piano natalità segnati come mantenuti.",
  },
  "organico-forze": {
    lettura:
      "Pagella la conta mantenuta come adeguamento di organici e dotazioni. La cifra «oltre 42 mila agenti» e «circa 6.100 unità operative» è quella rivendicata nel documento della maggioranza, riportata dalla stampa. Questo bilancio non la riconta.",
  },
};
