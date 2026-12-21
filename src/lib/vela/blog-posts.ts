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
  {
    slug: "erste-nachricht-schreiben-ehrlich",
    title: "Die erste Nachricht: Wie du ehrlich schreibst, ohne Floskeln und ohne Druck",
    description: "Konkrete Tipps für eine erste Dating-Nachricht, die ehrlich, neugierig und persönlich ist – statt „Hey, wie geht’s?“ ins Leere zu schicken.",
    kicker: "Ehrliche Kommunikation",
    publishedAt: "2026-12-21",
    readingMinutes: 5,
    summary: "Die erste Nachricht entscheidet oft, ob ein Gespräch entsteht. Mit Ehrlichkeit, einer echten Frage und etwas Mut wird daraus kein Pflichtprogramm.",
    intro: [
      "Vor der ersten Nachricht sitzen viele Menschen länger als vor einer Bewerbung. Man tippt, löscht, tippt wieder – und schickt am Ende doch ein „Hey, wie geht’s?“. Die Antwort darauf ist meistens genauso knapp, und das Gespräch versandet nach drei Zeilen.",
      "Das Problem ist nicht fehlender Witz. Das Problem ist, dass eine Standardnachricht nichts über dich verrät und dem Gegenüber nichts gibt, worauf es antworten kann. Ehrliche Kommunikation beginnt genau hier: mit einem Satz, der zeigt, dass du wirklich gelesen hast."
    ],
    sections: [
      {
        heading: "Warum Floskeln Gespräche ausbremsen",
        paragraphs: [
          "Eine Floskel ist bequem, weil sie zu jedem Profil passt. Genau deshalb wirkt sie aber auch beliebig. Wer sie bekommt, spürt sofort: Diese Nachricht hätte jede andere Person genauso erhalten können.",
          "Dazu kommt, dass eine allgemeine Frage die ganze Arbeit beim Gegenüber ablädt. „Erzähl mal was über dich“ klingt offen, fühlt sich aber an wie ein Formular. Eine gute erste Nachricht nimmt der anderen Person diese Last ab."
        ],
      },
      {
        heading: "Die einfache Formel: Beobachtung, Gefühl, Frage",
        paragraphs: [
          "Eine ehrliche erste Nachricht braucht keine perfekte Pointe. Sie braucht drei kleine Bausteine, die zusammen meist nur zwei bis drei Sätze ergeben.",
          "Zuerst eine konkrete Beobachtung aus dem Profil. Dann ein kurzer, ehrlicher Satz dazu, was dich daran anspricht. Und zum Schluss eine Frage, die man nicht mit Ja oder Nein beantworten kann."
        ],
        bullets: [
          "Beobachtung: „Du schreibst, dass du sonntags gern ohne Ziel wanderst.“",
          "Gefühl: „Das kenne ich, bei mir endet das meistens bei einer Hütte mit Kaiserschmarrn.“",
          "Frage: „Was war der schönste Ort, an dem du so zufällig gelandet bist?“"
        ],
      },
      {
        heading: "Ehrlich sein heißt nicht, alles zu erzählen",
        paragraphs: [
          "Ehrlichkeit wird oft mit totaler Offenheit verwechselt. Am Anfang geht es aber nicht darum, deine ganze Lebensgeschichte zu teilen. Es geht darum, nichts vorzuspielen.",
          "Du musst nicht vorgeben, dass du Jazz liebst, nur weil es im Profil steht. Du kannst ehrlich sagen: „Von Jazz habe ich wenig Ahnung, aber ich bin neugierig – womit sollte ich anfangen?“ Das ist sympathischer als jede gespielte Begeisterung.",
          "Genauso gilt: Wenn du gerade wenig Zeit hast, schreib das. Ein kurzer Hinweis wie „Ich antworte heute Abend ausführlicher“ ist ehrlicher als stundenlanges Schweigen ohne Erklärung."
        ],
      },
      {
        heading: "Wenn ein Foto-Schleier im Spiel ist",
        paragraphs: [
          "Bei Vela sind Profilfotos anfangs verschleiert. Das verändert die erste Nachricht spürbar: Komplimente zum Aussehen fallen weg, und plötzlich zählt, was jemand schreibt und denkt.",
          "Viele empfinden das als Erleichterung. Statt über ein Foto zu urteilen, reagierst du auf Interessen, Formulierungen und Humor. Nutze das bewusst und stelle Fragen, die neugierig auf den Menschen machen, nicht auf sein Bild."
        ],
      },
      {
        heading: "Typische Fehler – und was du stattdessen tun kannst",
        paragraphs: [
          "Ein paar Muster tauchen immer wieder auf und lassen sich leicht vermeiden, wenn man sie einmal erkannt hat."
        ],
        bullets: [
          "Copy-Paste an viele Profile: Schreib lieber weniger Nachrichten, dafür jede einzeln.",
          "Zu lange Textblöcke: Zwei bis drei Sätze reichen für den Anfang völlig.",
          "Sofort nach Treffen oder Nummer fragen: Erst ein paar Nachrichten Rhythmus finden lassen.",
          "Ironie ohne Kontext: Was im Kopf lustig klingt, kann schriftlich schnell abweisend wirken.",
          "Auf Antwort drängen: Ein Nachhaken nach einigen Tagen ist okay, mehrere sind Druck."
        ],
      },
      {
        heading: "Und wenn keine Antwort kommt?",
        paragraphs: [
          "Nicht jede ehrliche Nachricht bekommt eine Antwort. Das sagt meist mehr über die Lebenssituation der anderen Person aus als über dich. Vielleicht passt der Zeitpunkt nicht, vielleicht ist schon ein anderes Gespräch im Gange.",
          "Nimm es als Information, nicht als Urteil. Wer bewusst und ehrlich schreibt, erhält vielleicht weniger Antworten – aber die, die kommen, sind meistens deutlich interessanter."
        ],
      }
    ],
    takeaways: [
      "Eine gute erste Nachricht bezieht sich auf etwas Konkretes aus dem Profil.",
      "Beobachtung, ehrliches Gefühl und offene Frage reichen als Struktur völlig aus.",
      "Ehrlich sein heißt, nichts vorzuspielen – nicht, alles zu erzählen.",
      "Weniger, dafür persönliche Nachrichten führen zu besseren Gesprächen."
    ],
    relatedSeoPaths: [
      "/slow-dating-salzburg",
      "/dating-ohne-ki"
    ],
  },
  {
    slug: "erstes-date-entspannt-und-sicher",
    title: "Das erste Date bewusst planen: Entspannt, sicher und ohne Erwartungsdruck",
    description: "Wie du ein erstes Treffen planst, das sich leicht anfühlt: passender Ort, klare Absprachen, Sicherheit und ein ehrlicher Abschluss.",
    kicker: "Bewusstes Kennenlernen",
    publishedAt: "2026-12-21",
    readingMinutes: 5,
    summary: "Ein erstes Date muss kein Bewerbungsgespräch sein. Mit ein paar einfachen Entscheidungen vorab wird es entspannter und sicherer für beide.",
    intro: [
      "Nach ein paar guten Nachrichten kommt der Moment, in dem einer von beiden fragt: „Wollen wir uns mal treffen?“ Für viele beginnt genau hier die Nervosität. Wohin? Wie lange? Und was, wenn es komisch wird?",
      "Bewusstes Kennenlernen heißt, diese Fragen nicht dem Zufall zu überlassen. Wer ein paar Dinge vorher klärt, kann sich beim Treffen auf das Wichtigste konzentrieren: herauszufinden, ob man sich im echten Leben genauso gut versteht wie im Chat."
    ],
    sections: [
      {
        heading: "Klein anfangen: kurze Treffen statt großer Abende",
        paragraphs: [
          "Ein erstes Date muss nicht drei Stunden dauern. Ein Kaffee, ein Spaziergang oder ein kurzes Treffen nach der Arbeit nimmt enorm viel Druck raus. Wenn es gut läuft, kann man immer noch verlängern.",
          "Ein bewusst kurzer Rahmen hilft auch beim Abschied. Niemand muss eine Ausrede erfinden, wenn nach einer Stunde klar ist, dass es nicht passt."
        ],
      },
      {
        heading: "Den richtigen Ort wählen",
        paragraphs: [
          "Für das erste Treffen eignen sich öffentliche, belebte Orte, an denen man gut reden kann. Laute Bars oder Kinos sind schwierig, weil man sich kaum unterhält oder gar nicht sieht.",
          "Gut funktionieren Cafés, bekannte Plätze in der Innenstadt oder ein Spaziergang auf einem belebten Weg. In Salzburg bieten sich etwa ein Treffpunkt beim Mirabellgarten oder ein Spaziergang am Salzach-Ufer an – überall dort, wo auch andere Menschen unterwegs sind."
        ],
        bullets: [
          "Öffentlich und belebt, besonders beim ersten Treffen.",
          "Ruhig genug, um sich wirklich zu unterhalten.",
          "Gut erreichbar, damit beide selbstständig an- und abreisen können.",
          "Ein Ort, an dem du dich selbst wohlfühlst."
        ],
      },
      {
        heading: "Sicherheit gehört dazu – ohne Misstrauen",
        paragraphs: [
          "Sicherheitsregeln haben nichts mit Misstrauen zu tun. Sie sind einfach vernünftig, egal wie sympathisch der Chat war.",
          "Sag einer vertrauten Person, wo und mit wem du dich triffst. Reise selbst an und ab, damit du jederzeit unabhängig gehen kannst. Und teile Adresse oder sehr persönliche Details erst, wenn du dich wirklich sicher fühlst.",
          "Wenn sich etwas falsch anfühlt, darfst du gehen. Ohne lange Erklärung. Ein höfliches „Ich mache mich jetzt auf den Weg“ reicht völlig. Bei Vela kannst du Profile außerdem melden, wenn dir ein Verhalten unangemessen erscheint."
        ],
      },
      {
        heading: "Erwartungen ehrlich ansprechen",
        paragraphs: [
          "Viele Missverständnisse entstehen, weil beide unterschiedliche Vorstellungen haben. Die eine Person sucht etwas Ernstes, die andere will erst mal schauen.",
          "Das muss nicht beim ersten Satz geklärt werden. Aber eine ehrliche Antwort auf die Frage „Was suchst du eigentlich gerade?“ spart beiden Zeit und Enttäuschung. Bewusstes Kennenlernen bedeutet, solche Fragen ruhig und ohne Vorwurf zu stellen."
        ],
      },
      {
        heading: "Gesprächsthemen, die wirklich tragen",
        paragraphs: [
          "Statt Lebenslauf-Abfrage helfen Fragen, die Geschichten hervorlocken. Sie zeigen, wie jemand denkt und was ihn bewegt."
        ],
        bullets: [
          "„Worauf hast du dich diese Woche am meisten gefreut?“",
          "„Was machst du an einem freien Tag, wenn dich niemand stört?“",
          "„Welches Hobby würdest du gern ausprobieren, hast dich aber noch nicht getraut?“",
          "„Was hat dich an meinem Profil neugierig gemacht?“"
        ],
      },
      {
        heading: "Ein ehrlicher Abschluss",
        paragraphs: [
          "Am Ende eines Treffens hilft Klarheit. Wenn du die Person wiedersehen möchtest, sag es. Wenn nicht, ist eine freundliche, ehrliche Nachricht am nächsten Tag fairer als langsames Verschwinden.",
          "Ein Satz wie „Danke für den netten Nachmittag, ich habe aber nicht das Gefühl, dass es zwischen uns funkt“ ist für beide leichter als wochenlange Ungewissheit."
        ],
      }
    ],
    takeaways: [
      "Kurze, öffentliche Treffen nehmen beim ersten Date Druck raus.",
      "Selbstständig an- und abreisen und eine vertraute Person informieren.",
      "Erwartungen offen, aber ohne Druck ansprechen.",
      "Ein ehrlicher Abschluss ist fairer als Ghosting."
    ],
    relatedSeoPaths: [
      "/slow-dating-salzburg",
      "/open-source-dating-app"
    ],
  },
  {
    slug: "open-source-dating-was-bedeutet-das",
    title: "Open Source beim Dating: Was offener Quellcode für dich als Nutzerin oder Nutzer bedeutet",
    description: "Was heißt Open Source bei einer Dating-App konkret? Ein verständlicher Überblick über Transparenz, Grenzen und die Fragen, die du stellen kannst.",
    kicker: "Open Source",
    publishedAt: "2026-12-21",
    readingMinutes: 5,
    summary: "Open Source klingt technisch, betrifft aber direkt dein Vertrauen. Was offener Quellcode leisten kann – und was nicht.",
    intro: [
      "Bei den meisten Dating-Apps bleibt verborgen, wie sie funktionieren. Wer sieht welche Profile? Was passiert mit Nachrichten? Welche Regeln entscheiden über Sichtbarkeit? Als Nutzerin oder Nutzer muss man das einfach glauben.",
      "Open Source dreht dieses Verhältnis um. Der Quellcode ist öffentlich einsehbar. Vela ist unter der MIT-Lizenz veröffentlicht, der Code liegt offen auf GitHub. Doch was bedeutet das im Alltag – auch für Menschen, die selbst nie eine Zeile Code lesen?"
    ],
    sections: [
      {
        heading: "Was Open Source überhaupt heißt",
        paragraphs: [
          "Open Source bedeutet, dass der Quellcode einer Software öffentlich zugänglich ist. Jeder kann nachlesen, wie die Anwendung aufgebaut ist, und Fehler oder Auffälligkeiten melden.",
          "Eine Open-Source-Lizenz wie MIT regelt zusätzlich, dass der Code weiterverwendet und verändert werden darf. Für dich als Nutzerin oder Nutzer ist vor allem der erste Teil wichtig: Es gibt keine geheime Logik, die nur intern bekannt ist."
        ],
      },
      {
        heading: "Warum das beim Dating besonders zählt",
        paragraphs: [
          "Dating ist sehr persönlich. Du teilst Interessen, Fotos und Gespräche, die oft intimer sind als in anderen Apps. Umso wichtiger ist es, nachvollziehen zu können, was mit diesen Informationen geschieht.",
          "Offener Code macht überprüfbar, ob etwa Tracker eingebunden sind oder ob Profile nach undurchsichtigen Kriterien sortiert werden. Bei Vela gibt es keine Werbe-Tracker und keine KI-Algorithmen, die über Matches entscheiden – und das lässt sich im Code nachprüfen."
        ],
      },
      {
        heading: "Was Open Source nicht automatisch garantiert",
        paragraphs: [
          "Offener Code ist kein Gütesiegel für alles. Er macht Dinge überprüfbar, aber er prüft sie nicht von selbst. Fehler können auch in offenem Code stecken, bis sie jemand findet.",
          "Außerdem zeigt der veröffentlichte Code, wie die Software gebaut ist. Wie ein Dienst betrieben wird, wo Daten gespeichert werden und welche Regeln gelten, steht ergänzend in der Datenschutzerklärung. Beides zusammen ergibt ein ehrliches Bild."
        ],
        bullets: [
          "Open Source heißt: überprüfbar, nicht automatisch fehlerfrei.",
          "Datenschutzerklärung und Code ergänzen sich.",
          "Transparenz lebt davon, dass Menschen tatsächlich hinschauen und Hinweise geben."
        ],
      },
      {
        heading: "Wie du Transparenz auch ohne Programmierkenntnisse nutzt",
        paragraphs: [
          "Du musst den Code nicht selbst lesen, um von Open Source zu profitieren. Schon das Wissen, dass andere ihn prüfen können, verändert die Anreize für einen Anbieter.",
          "Wenn dich ein Thema konkret interessiert, kannst du gezielt nachfragen oder in öffentlichen Diskussionen auf GitHub mitlesen. Viele Fragen wurden dort vielleicht schon gestellt und beantwortet."
        ],
      },
      {
        heading: "Fragen, die du jeder Dating-App stellen kannst",
        paragraphs: [
          "Ob offen oder nicht: Diese Fragen helfen dir, eine App besser einzuschätzen."
        ],
        bullets: [
          "Ist der Quellcode öffentlich einsehbar?",
          "Welche Drittanbieter-Skripte oder Tracker sind eingebunden?",
          "Nach welchen Regeln werden Profile angezeigt?",
          "Wie kann ich mein Konto und meine Daten löschen?",
          "Wo erfahre ich, wie Meldungen behandelt werden?"
        ],
      },
      {
        heading: "Offenheit als Haltung",
        paragraphs: [
          "Am Ende ist Open Source mehr als eine Lizenzfrage. Es ist eine Haltung: Wer seinen Code zeigt, lädt zur Kritik ein und muss sich daran messen lassen.",
          "Für bewusstes Kennenlernen passt das gut zusammen. Ehrlichkeit zwischen Menschen fällt leichter, wenn auch die Plattform selbst nichts versteckt."
        ],
      }
    ],
    takeaways: [
      "Open Source macht den Code einer App öffentlich überprüfbar.",
      "Vela ist unter MIT-Lizenz auf GitHub veröffentlicht, ohne Werbe-Tracker.",
      "Offener Code ist kein Garant für Fehlerfreiheit, aber eine Einladung zur Kontrolle.",
      "Code und Datenschutzerklärung gemeinsam geben das vollständigste Bild."
    ],
    relatedSeoPaths: [
      "/open-source-dating-app",
      "/dating-ohne-ki"
    ],
  },
  {
    slug: "ghosting-vermeiden-ehrlich-absagen",
    title: "Ghosting vermeiden: So sagst du ehrlich und respektvoll ab",
    description: "Warum Ghosting beide Seiten belastet und wie du mit kurzen, ehrlichen Nachrichten freundlich absagst – mit Formulierungen für jede Situation.",
    kicker: "Ehrliche Kommunikation",
    publishedAt: "2026-12-21",
    readingMinutes: 4,
    summary: "Einfach nicht mehr antworten scheint bequem. Eine ehrliche Absage kostet zwei Sätze und hinterlässt bei beiden ein besseres Gefühl.",
    intro: [
      "Fast alle, die online daten, haben es schon erlebt: Ein Gespräch läuft gut, vielleicht gab es sogar ein Treffen – und dann kommt einfach nichts mehr. Keine Erklärung, keine Absage, nur Stille.",
      "Ghosting fühlt sich für die verlassene Seite oft schlimmer an als eine klare Absage. Und auch wer ghostet, trägt das unangenehme Gefühl manchmal länger mit sich herum, als ihm lieb ist. Dabei braucht eine ehrliche Absage nur ein paar Worte."
    ],
    sections: [
      {
        heading: "Warum wir überhaupt ghosten",
        paragraphs: [
          "Meistens steckt keine böse Absicht dahinter. Viele wollen niemanden verletzen und hoffen, dass Schweigen sanfter ist als ein Nein. Andere sind unsicher, was sie schreiben sollen, und schieben die Nachricht so lange vor sich her, bis sie peinlich wird.",
          "Auch die Masse an parallelen Chats spielt eine Rolle. Wer gleichzeitig mit vielen Menschen schreibt, verliert leichter den Überblick – und Einzelne fallen einfach durch. Slow Dating mit weniger, dafür bewussteren Gesprächen macht ehrliche Absagen deutlich leichter."
        ],
      },
      {
        heading: "Was Schweigen beim Gegenüber auslöst",
        paragraphs: [
          "Ohne Antwort bleibt die andere Person mit offenen Fragen zurück. War es etwas, das ich gesagt habe? Ist etwas passiert? Soll ich noch einmal schreiben?",
          "Diese Ungewissheit kann tagelang beschäftigen. Eine klare, freundliche Absage beendet sie in einem Moment. Sie ist nicht hart, sondern respektvoll."
        ],
      },
      {
        heading: "Die Grundregeln einer guten Absage",
        paragraphs: [
          "Eine Absage muss weder lang noch perfekt sein. Sie sollte vor allem ehrlich, freundlich und eindeutig sein."
        ],
        bullets: [
          "Kurz halten: Zwei bis drei Sätze genügen.",
          "Bei dir bleiben: „Ich merke …“ statt „Du bist …“.",
          "Eindeutig sein: Keine vagen Hoffnungen wecken, wenn du kein Interesse hast.",
          "Danke sagen: Für das Gespräch oder das Treffen.",
          "Keine Rechtfertigungsschleife: Du musst nicht jedes Detail begründen."
        ],
      },
      {
        heading: "Formulierungen für typische Situationen",
        paragraphs: [
          "Nach ein paar Nachrichten: „Danke für das nette Gespräch. Ich merke aber, dass es für mich nicht ganz passt, und wollte dir das ehrlich sagen. Alles Gute dir!“",
          "Nach einem ersten Treffen: „Ich fand den Nachmittag angenehm, habe aber nicht das Gefühl, dass sich mehr daraus entwickelt. Danke für deine Zeit und viel Glück bei der Suche.“",
          "Wenn sich deine Lebenssituation geändert hat: „Bei mir hat sich gerade einiges verändert, und ich möchte mich momentan nicht weiter kennenlernen. Das hat nichts mit dir zu tun.“"
        ],
      },
      {
        heading: "Wenn du eine Absage bekommst",
        paragraphs: [
          "Eine ehrliche Absage zu bekommen, tut kurz weh. Aber sie ist ein Zeichen von Respekt. Eine knappe Antwort wie „Danke für deine Ehrlichkeit, dir auch alles Gute“ reicht, um das Gespräch fair zu beenden.",
          "Diskutieren oder Überreden lohnt sich fast nie. Gefühle lassen sich nicht verhandeln, und wer respektvoll gehen darf, behält beide Seiten in guter Erinnerung."
        ],
      },
      {
        heading: "Wann Schweigen in Ordnung ist",
        paragraphs: [
          "Es gibt eine wichtige Ausnahme: Wenn sich jemand übergriffig, beleidigend oder bedrohlich verhält, schuldest du keine Erklärung. Dann darfst du das Gespräch sofort beenden, die Person blockieren und das Profil melden.",
          "Ehrliche Kommunikation ist eine Haltung gegenüber Menschen, die sich ebenfalls respektvoll verhalten – keine Pflicht gegenüber jedem."
        ],
      }
    ],
    takeaways: [
      "Ghosting hinterlässt Ungewissheit, eine Absage schafft Klarheit.",
      "Gute Absagen sind kurz, ehrlich, freundlich und eindeutig.",
      "Wer weniger parallele Chats führt, sagt leichter ehrlich ab.",
      "Bei übergriffigem Verhalten darfst du ohne Erklärung blockieren und melden."
    ],
    relatedSeoPaths: [
      "/dating-ohne-ki",
      "/slow-dating-salzburg"
    ],
  },
  {
    slug: "winter-dates-salzburg-ideen",
    title: "Winter-Dates in Salzburg: Ideen für bewusste Treffen in der kalten Jahreszeit",
    description: "Ruhige Date-Ideen für den Winter in Salzburg und Österreich: Spaziergänge, Aussichtspunkte und Tipps, wie Treffen bei Kälte entspannt bleiben.",
    kicker: "Dating in Salzburg",
    publishedAt: "2026-12-21",
    readingMinutes: 5,
    summary: "Kalte Tage sind kein Grund, Treffen aufzuschieben. Mit etwas Planung werden Winter-Dates in Salzburg ruhig, gemütlich und persönlich.",
    intro: [
      "Im Winter ziehen sich viele zurück. Es wird früh dunkel, draußen ist es kalt, und die Couch wirkt verlockender als jedes Treffen. Gleichzeitig ist die stille Jahreszeit eine gute Zeit, um Menschen bewusst kennenzulernen.",
      "Salzburg hat dafür viel zu bieten, ohne dass man aufwendige Programme planen muss. Hier sind Ideen und praktische Tipps für Winter-Dates, die sich leicht anfühlen – in Salzburg und überall sonst in Österreich und im DACH-Raum."
    ],
    sections: [
      {
        heading: "Warum Winter-Dates gut zu Slow Dating passen",
        paragraphs: [
          "Im Winter ist der Alltag ruhiger. Weniger Termine, weniger Ablenkung, mehr Zeit für Gespräche. Das passt zu einem bewussten Kennenlernen, bei dem nicht die Menge an Treffen zählt, sondern ihre Qualität.",
          "Außerdem bringt Kälte Menschen ganz natürlich zusammen: Man sucht gemeinsam einen warmen Ort, teilt einen Tee und hat sofort ein erstes Gesprächsthema."
        ],
      },
      {
        heading: "Spaziergänge mit Aussicht",
        paragraphs: [
          "Ein Spaziergang ist das klassische erste Treffen – auch im Winter. Wichtig ist nur, ihn kürzer zu planen und warm genug angezogen zu sein.",
          "Am Salzach-Ufer lässt es sich gut nebeneinander gehen und reden, ohne dass Stille unangenehm wird. Wer etwas Aussicht mag, kann auf den Kapuzinerberg spazieren und von oben auf die verschneite Altstadt schauen. Der Mirabellgarten ist auch im Winter ein bekannter, gut erreichbarer Treffpunkt."
        ],
        bullets: [
          "Bei Schnee und Eis auf rutschfeste Schuhe achten.",
          "Lieber bei Tageslicht starten, weil es früh dunkel wird.",
          "Einen warmen Ort für danach im Kopf haben.",
          "Wege wählen, die belebt und gut beleuchtet sind."
        ],
      },
      {
        heading: "Drinnen statt draußen",
        paragraphs: [
          "Wenn es zu kalt ist, sind gemütliche Orte drinnen die bessere Wahl. Ein ruhiges Kaffeehaus hat in Österreich Tradition und eignet sich perfekt für lange Gespräche.",
          "Auch Museen oder Ausstellungen funktionieren gut für ein zweites Treffen. Man hat einen gemeinsamen Gesprächsanlass, kann sich aber trotzdem unterhalten. Schau am besten vorher auf den offiziellen Seiten nach, was gerade geöffnet ist."
        ],
      },
      {
        heading: "Winterliche Stimmung bewusst erleben",
        paragraphs: [
          "In der Adventzeit und rund um die Feiertage gibt es in vielen österreichischen Städten Märkte und festliche Beleuchtung. Für ein erstes Date können sie allerdings sehr voll und laut sein.",
          "Wenn du so etwas gemeinsam erleben möchtest, wähle lieber eine ruhigere Tageszeit oder spaziere nur kurz durch, bevor ihr euch für ein Gespräch an einen stilleren Ort setzt."
        ],
      },
      {
        heading: "Praktische Tipps für Treffen bei Kälte",
        paragraphs: [
          "Ein paar Kleinigkeiten machen den Unterschied, damit ein Winter-Date nicht an kalten Füßen scheitert."
        ],
        bullets: [
          "Vorher klar absprechen, ob ihr draußen oder drinnen startet.",
          "Einen flexiblen Plan B haben, falls das Wetter umschlägt.",
          "Öffentliche Verkehrsmittel und Rückweg im Blick behalten.",
          "Nicht zu spät am Abend starten, wenn ihr euch noch nicht kennt.",
          "Ehrlich sagen, wenn dir kalt ist – das ist kein Stimmungskiller."
        ],
      },
      {
        heading: "Auch außerhalb von Salzburg",
        paragraphs: [
          "Die Ideen lassen sich leicht übertragen. Ob in Wien, Graz, Innsbruck, München oder Zürich: Ein Spaziergang an einem bekannten Fluss oder Park, danach ein warmes Getränk an einem ruhigen Ort – mehr braucht ein gutes erstes Treffen selten.",
          "Entscheidend ist nicht die perfekte Kulisse, sondern dass ihr beide entspannt seid und euch zuhören könnt."
        ],
      }
    ],
    takeaways: [
      "Der Winter ist eine ruhige, gute Zeit für bewusstes Kennenlernen.",
      "Salzach-Ufer, Kapuzinerberg und Mirabellgarten eignen sich für kurze Spaziergänge.",
      "Kaffeehäuser sind eine gemütliche Alternative bei Kälte.",
      "Plan B, warme Kleidung und Tageslicht machen Winter-Dates entspannter."
    ],
    relatedSeoPaths: [
      "/slow-dating-salzburg",
      "/dating-ohne-ki"
    ],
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
