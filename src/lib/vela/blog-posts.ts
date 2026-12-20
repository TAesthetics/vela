/**
 * Public SEO blog posts for Vela.
 * Adding a new article is as simple as appending one object to BLOG_POSTS
 * and regenerating public/sitemap.xml via buildSitemap().
 */

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  kicker: string;
  publishedAt: string;
  readingMinutes: number;
  summary: string;
  intro: string[];
  sections: BlogSection[];
  takeaways: string[];
  relatedSeoPaths: string[];
};

export const BLOG_INDEX_META = {
  path: "/blog",
  title: "Vela Blog – Slow Dating, Datenschutz & echte Gespräche",
  description:
    "Artikel über Slow Dating, Dating ohne KI-Algorithmen, den Foto-Schleier, Datenschutz und bewusstes Kennenlernen in Salzburg und Österreich.",
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "slow-dating-statt-swipen",
    title: "Slow Dating statt Endlos-Swipen: Warum weniger Matches zu besseren Gesprächen führen",
    description:
      "Warum schnelles Wischen oft in Gesprächsmüdigkeit endet und wie Slow Dating mit weniger Kontakten wieder Raum für echtes Interesse schafft.",
    kicker: "Slow Dating",
    publishedAt: "2026-12-20",
    readingMinutes: 4,
    summary:
      "Viele Matches fühlen sich kurz gut an, führen aber selten zu echten Gesprächen. Warum Entschleunigung beim Kennenlernen den Unterschied macht.",
    intro: [
      "Wer schon einmal zwanzig Minuten lang Profile nach links und rechts gewischt hat, kennt das seltsame Gefühl danach: Viele Gesichter gesehen, vielleicht sogar ein paar Matches gesammelt – und trotzdem keine Lust mehr, eine einzige Nachricht zu schreiben.",
      "Das liegt selten an den Menschen hinter den Profilen. Es liegt an der Mechanik des schnellen Wischens. Wenn wir in Sekundenbruchteilen nach einem ersten Foto entscheiden, schaltet unser Kopf in den Sortiermodus statt in den Gesprächsmodus. Genau hier setzt Slow Dating an.",
    ],
    sections: [
      {
        heading: "Warum zu viel Auswahl Gespräche ausbremst",
        paragraphs: [
          "Klassische Dating-Apps sind wie ein endloser Feed gebaut. Hinter jedem Profil wartet sofort das nächste, das vielleicht noch besser passt, noch lustiger wirkt oder ein noch schärferes Urlaubsfoto hat. Dieser ständige Vergleich nimmt jeder einzelnen Begegnung die Ruhe.",
          "Wer zehn offene Chats gleichzeitig hat, antwortet zwangsläufig kürzer. Aus Neugier wird Routine, aus Routine wird Schweigen. Beide Seiten spüren, dass niemand wirklich da ist – und schließen die App irgendwann genervt.",
          "Dazu kommt ein leiser Ermüdungseffekt: Wenn jeder Abend mit fünfzig flüchtigen Eindrücken beginnt, fehlt die Energie, einer einzelnen Person wirklich zuzuhören. Weniger Auswahl fühlt sich anfangs ungewohnt an, macht das Kennenlernen aber sofort leichter.",
        ],
      },
      {
        heading: "Was Slow Dating anders macht",
        paragraphs: [
          "Slow Dating bedeutet nicht, dass Kennenlernen kompliziert oder steif sein muss. Es bedeutet nur, das Tempo wieder auf ein menschliches Maß zu bringen: weniger Profile pro Abend, mehr Aufmerksamkeit für das, was jemand tatsächlich schreibt.",
          "Wenn du dir Zeit für zwei oder drei Sätze nimmst, merkst du sehr schnell, ob zwischen euch ein echter Rhythmus entsteht. Ein ruhiger Austausch über ein gemeinsames Interesse sagt oft mehr aus als fünfzig flüchtige Likes.",
        ],
        bullets: [
          "Lieber zwei bewusste Gespräche parallel führen als fünfzehn halbherzige Chats.",
          "Ein Profil erst lesen, bevor man reagiert – und genau auf einen konkreten Satz antworten.",
          "Bewusste Pausen machen, statt abends automatisch durch einen Feed zu scrollen.",
          "Nach einigen guten Nachrichten lieber entspannt einen Kaffee vorschlagen, statt wochenlang zu tippen.",
        ],
      },
      {
        heading: "Wie Vela ruhiges Kennenlernen unterstützt",
        paragraphs: [
          "Bei Vela steht am Anfang kein Foto-Karussell, sondern ein Satz. Das Profilbild bleibt zunächst hinter einem weichen Schleier verborgen und hebt sich erst, wenn ihr beide je drei echte Nachrichten miteinander geschrieben habt.",
          "Weil Vela ohne KI-Sortierung und ohne endlose Push-Tricks auskommt, entsteht kein Druck, möglichst schnell möglichst viele Kontakte zu sammeln. Du öffnest Vela direkt im Browser auf Handy oder Computer – oder legst es dir als Web-App auf den Home-Bildschirm – und nimmst dir genau so viel Zeit, wie ein echtes Gespräch braucht.",
        ],
      },
      {
        heading: "Ein einfacher Einstieg für deinen Alltag",
        paragraphs: [
          "Du musst deine ganze Woche nicht umstellen, um langsamer zu daten. Es reicht schon, wenn du dir einen festen, ruhigen Moment am Tag nimmst – etwa zehn Minuten am Abend bei einer Tasse Tee – und genau einer Person eine ehrliche, persönliche Nachricht schreibst.",
          "Oft merkst du schon nach wenigen Tagen, wie angenehm es ist, wieder echte Antworten zu lesen statt immer wieder dasselbe knappe „Hey, wie geht's?“. Qualität entsteht nicht durch mehr Tempo, sondern durch echte Aufmerksamkeit.",
        ],
      },
    ],
    takeaways: [
      "Weniger gleichzeitige Chats erhöhen die Chance auf echte, lebendige Gespräche.",
      "Ein konkreter Bezug auf einen Satz im Profil wirkt stärker als jeder Standard-Spruch.",
      "Entschleunigtes Dating schützt vor App-Müdigkeit und macht Treffen wieder entspannter.",
    ],
    relatedSeoPaths: ["/slow-dating-salzburg", "/dating-ohne-ki"],
  },
  {
    slug: "dating-ohne-ki-algorithmen",
    title: "Dating ohne KI-Algorithmen: Wie transparente Regeln echte Begegnungen schützen",
    description:
      "Warum intransparente Algorithmen und KI-Texte beim Dating Vertrauen kosten – und was passiert, wenn klare Regeln statt Blackbox gelten.",
    kicker: "Dating ohne KI",
    publishedAt: "2026-12-18",
    readingMinutes: 4,
    summary:
      "KI-geschriebene Nachrichten und geheime Bewertungs-Scores entfernen Dating immer weiter vom echten Menschen. Klare Regeln schaffen wieder Vertrauen.",
    intro: [
      "Immer mehr Dating-Plattformen werben mit künstlicher Intelligenz: KI soll Profile optimieren, Eisbrecher formulieren, Chats vorschlagen und im Hintergrund berechnen, wen du überhaupt zu sehen bekommst. Auf den ersten Blick klingt das bequem – im Alltag sorgt es oft für das genaue Gegenteil von Nähe.",
      "Wenn du bei einer charmanten Nachricht nicht mehr weißt, ob sie wirklich von deinem Gegenüber stammt oder aus einem Textgenerator kopiert wurde, schleicht sich Misstrauen ein, noch bevor das Gespräch überhaupt begonnen hat.",
    ],
    sections: [
      {
        heading: "Das Problem mit der Blackbox beim Kennenlernen",
        paragraphs: [
          "Bei vielen großen Apps bleibt unsichtbar, nach welchen Kriterien Profile gereiht werden. Oft geht es nicht darum, wer gut zu dir passt, sondern darum, wie lange du in der App bleibst. Interne Beliebtheitswerte oder Engagement-Modelle belohnen auffällige Fotos und schnelle Klicks statt ruhiger, ehrlicher Profile.",
          "Für Nutzerinnen und Nutzer fühlt sich das schnell willkürlich an. Manche Profile tauchen kaum auf, andere werden ständig nach vorn gespült – ohne dass nachvollziehbar wäre, warum. Wer das Gefühl hat, von einem unsichtbaren System bewertet zu werden, verliert die Lust am offenen Schreiben.",
        ],
      },
      {
        heading: "Warum menschliche Sprache unersetzlich bleibt",
        paragraphs: [
          "Ein echtes Gespräch lebt von kleinen Ecken und Kanten: einer unerwarteten Formulierung, trockenem Humor, einer ehrlichen Rückfrage oder auch einmal einem kleinen Tippfehler. KI-Texte klingen dagegen oft glatt, höflich und austauschbar.",
          "Spätestens beim ersten Kaffee im echten Leben fällt auf, wenn Tonfall und Persönlichkeit nicht zum Chat passen. Ehrlichkeit spart beiden Seiten Zeit. Ein kurzer, selbst geschriebener Satz mit echtem Interesse ist immer mehr wert als ein perfekt polierter Absatz aus dem Generator.",
        ],
      },
      {
        heading: "Klare Regeln statt versteckter Bewertung",
        paragraphs: [
          "Vela verzichtet bewusst auf KI-Features und auf geheime Attraktivitäts-Scores. Es gibt keinen Algorithmus, der dich heimlich einstuft, keine automatisch erzeugten Antworten und keine künstlichen Profile.",
          "Stattdessen gelten einfache, offene Regeln, die jede und jeder sofort versteht: Erst kommt der Satz, dann das Gespräch, und nach je drei echten Nachrichten von beiden Seiten hebt sich der Foto-Schleier. Weil der Quellcode von Vela offen einsehbar ist, muss man diesem Versprechen nicht blind glauben.",
        ],
        bullets: [
          "Keine KI-generierten Nachrichten oder künstlichen Profile.",
          "Kein versteckter Attraktivitäts-Score im Hintergrund.",
          "Transparente Mechanik und offener Quellcode unter MIT-Lizenz.",
          "Direkt im Browser nutzbar, ohne fremde Werbe-Skripte.",
        ],
      },
      {
        heading: "Woran du eine faire Plattform erkennst",
        paragraphs: [
          "Wenn du eine Dating-Plattform prüfst, lohnt sich ein nüchterner Blick auf drei Fragen: Verstehst du in einem Satz, wie Kontakte entstehen? Bleiben deine Gespräche frei von künstlichen Schreibhilfen? Und legt der Anbieter offen, wie Daten verarbeitet werden?",
          "Wo diese drei Antworten klar ausfallen, entsteht wieder Ruhe. Du weißt, dass am anderen Ende ein echter Mensch sitzt, der sich genauso bewusst Zeit nimmt wie du – und genau daraus wachsen Begegnungen, die auch offline tragen.",
        ],
      },
    ],
    takeaways: [
      "Intransparente Algorithmen optimieren oft auf Verweildauer statt auf gute Gespräche.",
      "Selbst geschriebene Nachrichten bauen von Anfang an echtes Vertrauen auf.",
      "Offene Regeln und einsehbarer Code machen Kennenlernen wieder nachvollziehbar.",
    ],
    relatedSeoPaths: ["/dating-ohne-ki", "/open-source-dating-app"],
  },
  {
    slug: "foto-schleier-erst-kennenlernen-dann-sehen",
    title: "Erst der Satz, dann das Gesicht: Wie Blind-Dating mit Foto-Schleier funktioniert",
    description:
      "Wie der Foto-Schleier bei Vela funktioniert, warum drei gegenseitige Nachrichten den Ton verändern und worüber man am besten startet.",
    kicker: "Foto-Schleier",
    publishedAt: "2026-12-15",
    readingMinutes: 4,
    summary:
      "Wenn das Foto nicht sofort im Mittelpunkt steht, ändert sich der gesamte Ton eines Chats. So funktioniert das Prinzip hinter dem Foto-Schleier.",
    intro: [
      "Im echten Leben entscheiden wir selten in einer halben Sekunde über ein unbewegtes Porträtfoto. Wir hören eine Stimme, erleben eine Reaktion im Gespräch, merken Humor oder Ruhe – und plötzlich wirkt ein Mensch ganz anders als auf einem schnellen Schnappschuss.",
      "Online läuft es meistens genau umgekehrt: Erst kommt das Foto in voller Größe, dann erst – wenn überhaupt – ein paar Stichworte im Profil. Der Foto-Schleier dreht diese Reihenfolge bewusst um und gibt dem Gespräch wieder den ersten Schritt.",
    ],
    sections: [
      {
        heading: "Wie das Prinzip der 3+3 Nachrichten abläuft",
        paragraphs: [
          "Bei Vela begegnest du einem Menschen zuerst über seine Worte. Das Profilbild ist zwar schon da, liegt aber hinter einem sanften Schleier. So entsteht Neugier statt oberflächlicher Mustererkennung.",
          "Erst wenn beide Seiten jeweils drei echte Nachrichten miteinander ausgetauscht haben, hebt sich der Schleier automatisch. Niemand muss dafür erst wochenlang im Dunkeln tappen, und gleichzeitig reicht dieser kurze Austausch völlig aus, um den ersten Eindruck nicht allein am Foto festzumachen.",
        ],
      },
      {
        heading: "Warum sich Gespräche dadurch ruhiger anfühlen",
        paragraphs: [
          "Ohne den sofortigen Fokus aufs Aussehen verschwinden plumpe Kommentare und standardisierte Anmachsprüche fast von selbst. Wer schreiben will, bezieht sich ganz natürlich auf einen Gedanken, eine Vorliebe oder eine kleine Geschichte aus dem Profil.",
          "Auch der eigene Druck sinkt: Du musst nicht das eine perfekte Studio-Foto liefern, um überhaupt gelesen zu werden. Deine Art zu denken, Fragen zu stellen und zuzuhören bekommt die erste Bühne. Viele merken erst dann, wie angenehm ein Chat ohne ständige Foto-Bewertung ist.",
        ],
      },
      {
        heading: "Gute Einstiege, wenn das Foto noch verschleiert ist",
        paragraphs: [
          "Viele fragen sich am Anfang, wie man ohne Foto-Bezug ins Gespräch kommt. Tatsächlich ist es oft sogar leichter, weil Profilsätze viel mehr echte Anknüpfungspunkte bieten als ein Selfie vor einer weißen Wand.",
          "Du brauchst keinen originellen Spruch und keine lange Vorstellung. Ein ehrlicher Gedanke zu dem, was dein Gegenüber geschrieben hat, öffnet fast immer eine natürliche Unterhaltung.",
        ],
        bullets: [
          "Stell eine offene Rückfrage zu einem Detail aus dem Profilsatz statt einer Ja/Nein-Frage.",
          "Teile kurz deinen eigenen Blickwinkel dazu, damit dein Gegenüber leicht anknüpfen kann.",
          "Bleib natürlich und kurz – zwei bis vier ehrliche Sätze sind ein idealer Anfang.",
          "Nimm dir beim Antworten kurz Zeit, statt nur ein einzelnes Wort zurückzuschicken.",
        ],
      },
      {
        heading: "Und wenn sich der Schleier hebt?",
        paragraphs: [
          "Natürlich spielt äußere Anziehung beim Dating eine Rolle – das will niemand kleinreden. Der Unterschied liegt im Zeitpunkt: Wenn du das Gesicht nach einem angenehmen Austausch siehst, verbindest du es bereits mit einer Persönlichkeit, einem Tonfall und einem echten Gespräch.",
          "Selbst wenn es einmal nicht funkt, bleibt der Umgang respektvoll und klar. Und wenn es passt, startet das weitere Kennenlernen auf einem deutlich wärmeren Fundament als nach einem zufälligen Rechts-Wisch.",
        ],
      },
    ],
    takeaways: [
      "Nach je drei echten Nachrichten von beiden Seiten hebt sich der Foto-Schleier bei Vela.",
      "Worte zuerst nehmen den Druck vom perfekten Selfie und fördern persönliche Einstiege.",
      "Aussehen bleibt wichtig, kommt aber erst ins Spiel, wenn schon ein echtes Gespräch da ist.",
    ],
    relatedSeoPaths: ["/dating-ohne-ki", "/slow-dating-salzburg"],
  },
  {
    slug: "datenschutz-bei-dating-apps",
    title: "Datenschutz bei Dating-Apps: Worauf du bei Tracking, Daten und Open Source achten solltest",
    description:
      "Dating-Profile enthalten sehr persönliche Angaben. Worauf du bei Trackern, Cookies, Datenlöschung und Open Source achten kannst.",
    kicker: "Datenschutz",
    publishedAt: "2026-12-12",
    readingMinutes: 5,
    summary:
      "Kaum eine App weiß so viel Privates über dich wie eine Dating-App. Ein praktischer Überblick zu Trackern, Datensparsamkeit und offenem Code.",
    intro: [
      "In einer Dating-App teilst du Dinge, die du nicht jeder beliebigen Website anvertrauen würdest: Fotos, Vorlieben, Wohnregion, persönliche Gedanken und private Chats. Trotzdem denken viele erst dann an Datenschutz, wenn die nächste personalisierte Werbung auffällig genau passt.",
      "Dabei lässt sich schon mit wenigen Blicken erkennen, ob eine Plattform respektvoll mit deinen Daten umgeht oder dich vor allem als Datenquelle behandelt. Ein paar klare Prüfpunkte helfen sofort bei der Einschätzung.",
    ],
    sections: [
      {
        heading: "1. Werbe-Tracker und Drittanbieter-Skripte",
        paragraphs: [
          "Viele Plattformen binden externe Analyse- und Werbedienste ein. Diese Skripte beobachten, wann du die App öffnest, wie lange du auf einzelnen Seiten bleibst und von welchem Gerät du kommst – oft verknüpft mit Profilen auf anderen Websites.",
          "Eine datensparsame Dating-Plattform braucht keine Werbe-Cookies und keine Drittanbieter-Tracker, um zu funktionieren. Sie speichert nur das, was für Anmeldung, Profil, Sicherheit und Nachrichten wirklich nötig ist. Je weniger fremde Dienste mitlesen, desto kleiner ist auch das Risiko, dass intime Angaben in Werbenetzwerken landen.",
        ],
      },
      {
        heading: "2. Klare Angaben zu Speicherdauer und Löschung",
        paragraphs: [
          "Guter Datenschutz zeigt sich nicht in juristischen Floskeln, sondern in klaren Antworten: Wo liegen die Daten? Wie lange bleiben sie gespeichert? Und kannst du dein Konto samt Inhalten sauber löschen, wenn du eine Pause machst oder jemanden gefunden hast?",
          "Achte auf eine verständliche Datenschutzerklärung, in der die einzelnen Dienste konkret benannt werden und keine versteckten Datenverkäufe vorkommen. Wenn du erst mehrere Menüs suchen musst, um dein Konto zu entfernen, ist das meist kein gutes Zeichen.",
        ],
      },
      {
        heading: "3. Warum Open Source beim Dating ein echter Vorteil ist",
        paragraphs: [
          "Bei geschlossener Software musst du Marketing-Aussagen einfach glauben. Bei Open-Source-Software liegt der Quellcode öffentlich einsehbar vor. Entwicklerinnen, Entwickler und interessierte Nutzer können nachsehen, welche Endpunkte angesprochen werden, ob fremde Tracker fehlen und wie Sicherheitsregeln umgesetzt sind.",
          "Vela steht unter der offenen MIT-Lizenz auf GitHub. Das Projekt verzichtet auf Werbe-Cookies und Third-Party-Analytics und läuft direkt als Web-App im Browser, sodass du auch ohne Store-Konto starten kannst.",
        ],
        bullets: [
          "Keine Werbe-Cookies und keine Drittanbieter-Tracking-Skripte.",
          "Quellcode offen auf GitHub unter MIT-Lizenz einsehbar.",
          "Nutzbar im Browser und als installierbare Web-App direkt auf dem Home-Bildschirm.",
          "Verständliche Datenschutz-Hinweise statt unlesbarer Werbe-Einwilligungen.",
        ],
      },
      {
        heading: "4. Was du selbst zusätzlich tun kannst",
        paragraphs: [
          "Auch auf einer datensparsamen Plattform lohnt sich ein bewusster Umgang mit eigenen Infos: Nutze ein eigenes, starkes Passwort, das du nirgendwo sonst verwendest, und teile genaue Wohnadressen, Nachnamen oder Arbeitsorte nicht schon in den ersten Nachrichten.",
          "Wechsle erst dann auf private Messenger oder Telefonnummern, wenn du dich wirklich wohlfühlst. Guter Datenschutz ist am stärksten, wenn eine faire Plattform und deine eigenen Grenzen Hand in Hand gehen.",
          "Prüfe außerdem kurz die Berechtigungen auf deinem Gerät: Eine Web-App im Browser braucht weder Zugriff auf deine Kontakte noch eine dauerhafte Standortfreigabe im Hintergrund. So behältst du selbst die Kontrolle darüber, was du wann teilst.",
        ],
      },
    ],
    takeaways: [
      "Dating-Apps sollten ohne Werbe-Tracker und versteckte Datenweitergabe auskommen.",
      "Eine klare Datenschutzerklärung und echte Kontolöschung sind Pflichtkriterien.",
      "Open Source macht Versprechen zu Datenschutz und Fairness überprüfbar.",
    ],
    relatedSeoPaths: ["/open-source-dating-app", "/dating-ohne-ki"],
  },
  {
    slug: "dating-in-salzburg-und-oesterreich",
    title: "Bewusstes Dating in Salzburg und Österreich: Tipps für echte Treffen ohne App-Stress",
    description:
      "Wie entspanntes Kennenlernen in Salzburg und Österreich gelingt: vom ruhigen Chat bis zu unkomplizierten Ideen für das erste Treffen.",
    kicker: "Salzburg & Österreich",
    publishedAt: "2026-12-10",
    readingMinutes: 4,
    summary:
      "Zwischen Altstadt, Salzach und kleineren Städten in Österreich fühlt sich Dating oft persönlicher an – wenn man den App-Stress draußen lässt.",
    intro: [
      "Wer in Salzburg oder anderen Städten in Österreich neue Menschen kennenlernt, merkt schnell: Die Wege sind kurz, viele kennen sich über zwei Ecken, und anonymer Massenbetrieb wie in einer Millionenmetropole passt oft gar nicht zum eigenen Lebensgefühl.",
      "Gerade deshalb funktioniert ruhiges, ehrliches Dating hier besonders gut. Wenn du nicht hundert Profile durchklickst, sondern dir Zeit für echte Gespräche nimmst, wird auch der Schritt vom Chat ins echte Leben viel entspannter und natürlicher.",
    ],
    sections: [
      {
        heading: "Warum kleinere Regionen vom langsamen Tempo profitieren",
        paragraphs: [
          "In einer überschaubaren Stadt wie Salzburg begegnet man sich beim Spazieren, im Kaffeehaus oder am Weg zur Uni vielleicht wirklich einmal wieder. Ein respektvoller, ruhiger Umgang im Chat zahlt sich deshalb doppelt aus.",
          "Statt möglichst schnell irgendwen zu treffen, lohnt es sich, erst ein paar Tage entspannt zu schreiben und zu spüren, ob Humor, Alltag und Werte zusammenpassen. Wer ehrlich kommuniziert, spart sich unangenehme Missverständnisse und geht mit deutlich besserer Stimmung in ein Treffen.",
        ],
      },
      {
        heading: "Unkomplizierte Ideen für ein erstes Treffen in Salzburg",
        paragraphs: [
          "Ein gutes erstes Treffen braucht keinen großen Aufwand und keine teure Reservierung. Entscheidend ist ein öffentlicher, angenehmer Ort, an dem ihr euch gut unterhalten könnt und beide die Dauer frei bestimmen können. Ein kurzer Rahmen von etwa einer Stunde nimmt sofort den Druck heraus.",
        ],
        bullets: [
          "Ein Kaffee in der Altstadt oder im Andräviertel, ohne Zeitdruck am Nachmittag.",
          "Ein ruhiger Spaziergang entlang der Salzach oder durch den Mirabellgarten.",
          "Bei gutem Wetter ein kurzer Weg Richtung Mönchsberg mit Blick über die Stadt.",
          "Ein Besuch auf einem Wochenmarkt oder in einer kleinen Buchhandlung als lockerer Gesprächsanlass.",
        ],
      },
      {
        heading: "Sicher und entspannt verabreden",
        paragraphs: [
          "Gerade beim ersten persönlichen Treffen sorgen ein paar einfache Gewohnheiten für ein gutes Bauchgefühl: Wählt einen gut besuchten Ort tagsüber oder am frühen Abend, reist getrennt an und sagt einer vertrauten Person kurz Bescheid, wo ihr seid.",
          "Wenn die Chemie stimmt, lässt sich aus einem Kaffee jederzeit spontan ein längerer Spaziergang machen – und wenn nicht, bleibt es ein nettes, kurzes Gespräch ohne unangenehme Verpflichtung. Klarheit ist dabei immer freundlicher als stilles Verschwinden.",
        ],
      },
      {
        heading: "Vela: Entwickelt in Salzburg, offen für ganz Österreich",
        paragraphs: [
          "Vela entsteht als unabhängiges Open-Source-Projekt in Salzburg – genau aus dem Wunsch heraus, eine ruhigere Alternative zu lauten Swipe-Apps zu schaffen. Du brauchst keinen Download aus einem App Store: Vela läuft direkt im Browser auf Handy und Computer und lässt sich bei Bedarf wie eine App auf deinem Home-Bildschirm speichern.",
          "Mit Foto-Schleier, klaren Regeln und ohne KI bleibt der Fokus dort, wo er beim Kennenlernen hingehört: auf einem ehrlichen Gespräch zwischen zwei echten Menschen.",
        ],
      },
    ],
    takeaways: [
      "Ein ruhiger Chat vorab macht das erste persönliche Treffen deutlich entspannter.",
      "Kaffee oder ein kurzer Spaziergang an einem öffentlichen Ort sind ideale erste Dates.",
      "Vela entsteht in Salzburg als offene, werbefreie Alternative zu schnellen Swipe-Apps.",
    ],
    relatedSeoPaths: ["/slow-dating-salzburg", "/open-source-dating-app"],
  },
];

const MONTHS_DE = [
  "Januar",
  "Februar",
  "März",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Dezember",
];

export function formatBlogDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const [, year, monthStr, dayStr] = match;
  const month = MONTHS_DE[Number(monthStr) - 1];
  if (!month) return isoDate;
  return `${Number(dayStr)}. ${month} ${year}`;
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function relatedBlogPosts(slug: string, limit = 2): BlogPost[] {
  return BLOG_POSTS.filter((post) => post.slug !== slug).slice(0, limit);
}

export function wordCountOfPost(post: BlogPost): number {
  const chunks = [
    post.title,
    post.summary,
    ...post.intro,
    ...post.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])]),
    ...post.takeaways,
  ];
  return chunks.join(" ").trim().split(/\s+/).filter(Boolean).length;
}

export function blogIndexJsonLd(siteUrl: string, ogImage: string): Record<string, unknown> {
  const blogUrl = `${siteUrl}/blog`;
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Vela Blog",
    description: BLOG_INDEX_META.description,
    url: blogUrl,
    inLanguage: "de-AT",
    publisher: {
      "@type": "Organization",
      name: "Vela",
      url: `${siteUrl}/`,
      logo: {
        "@type": "ImageObject",
        url: ogImage,
      },
    },
    blogPost: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.publishedAt,
      url: `${siteUrl}/blog/${post.slug}`,
    })),
  };
}

export function blogPostJsonLd(post: BlogPost, siteUrl: string, ogImage: string): Record<string, unknown> {
  const url = `${siteUrl}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    inLanguage: "de-AT",
    image: [ogImage],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Organization",
      name: "Vela",
      url: `${siteUrl}/`,
    },
    publisher: {
      "@type": "Organization",
      name: "Vela",
      url: `${siteUrl}/`,
      logo: {
        "@type": "ImageObject",
        url: ogImage,
      },
    },
  };
}
