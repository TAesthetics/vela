import { createFileRoute } from "@tanstack/react-router";
import { Block, InfoPage } from "@/components/vela/growth";
import { seoHead, seoPage } from "@/lib/vela/growth";

export const Route = createFileRoute("/slow-dating-salzburg")({
  head: () => seoHead(seoPage("/slow-dating-salzburg")),
  component: SlowDatingSalzburg,
});

function SlowDatingSalzburg() {
  return (
    <InfoPage path="/slow-dating-salzburg" kicker="Slow Dating" heading="Slow Dating aus Salzburg & Österreich">
      <p>Vela kommt aus Salzburg. Die Idee: weniger Tempo, mehr Gespräch. Slow Dating heißt bei uns, dass ihr euch zuerst schreibt und euch erst danach seht.</p>
      <Block title="Erst kennenlernen, dann sehen">
        <p>Das Foto bleibt verschleiert, bis ihr beide je 3 echte Nachrichten geschrieben habt. So zählt zuerst, was jemand sagt – nicht, wie schnell du wischst.</p>
      </Block>
      <Block title="Aus Österreich, für den DACH-Raum">
        <p>Vela wird in Salzburg entwickelt, spricht Deutsch mit dir und hält sich an österreichisches und europäisches Recht, inklusive DSGVO. Impressum und Datenschutzerklärung findest du unten.</p>
      </Block>
      <Block title="Ruhiger daten">
        <p>Keine Push-Flut, keine gekauften Profile, keine KI-Nachrichten. Du entscheidest in deinem Tempo, mit wem du schreibst.</p>
      </Block>
      <Block title="Gleich ausprobieren">
        <p>Vela ist kostenlos nutzbar und läuft im Browser. Leg es dir als App auf den Home-Bildschirm – ganz ohne Store.</p>
      </Block>
    </InfoPage>
  );
}
