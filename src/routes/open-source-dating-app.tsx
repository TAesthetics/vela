import { createFileRoute } from "@tanstack/react-router";
import { Block, InfoPage } from "@/components/vela/growth";
import { seoHead, seoPage } from "@/lib/vela/growth";

export const Route = createFileRoute("/open-source-dating-app")({
  head: () => seoHead(seoPage("/open-source-dating-app")),
  component: OpenSourceDatingApp,
});

function OpenSourceDatingApp() {
  return (
    <InfoPage path="/open-source-dating-app" kicker="Open Source" heading="Open-Source-Dating-App mit Datenschutz zuerst">
      <p>Bei Vela kannst du nachlesen, was die App mit deinen Daten macht – weil der gesamte Quellcode offen ist.</p>
      <Block title="Quellcode unter MIT-Lizenz">
        <p>Der Code liegt öffentlich auf GitHub: <a className="underline" href="https://github.com/TAesthetics/vela">github.com/TAesthetics/vela</a>. Jede und jeder kann ihn prüfen, Fehler melden und mitbauen.</p>
      </Block>
      <Block title="Datenschutz zuerst">
        <p>Keine Tracker, keine Analyse-Skripte, keine Werbe-Cookies. Wir speichern nur, was Vela zum Funktionieren braucht, und du kannst deine Daten jederzeit exportieren oder dein Konto löschen.</p>
      </Block>
      <Block title="Ohne KI">
        <p>Keine KI schreibt für dich, keine KI bewertet dein Gesicht. Das Foto bleibt verschleiert, bis ihr beide je 3 echte Nachrichten geschrieben habt.</p>
      </Block>
      <Block title="Aus Salzburg, Österreich">
        <p>Vela wird in Österreich betrieben und entwickelt. Wer dahintersteht, steht im Impressum.</p>
      </Block>
    </InfoPage>
  );
}
