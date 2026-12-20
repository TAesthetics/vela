import { createFileRoute } from "@tanstack/react-router";
import { Block, InfoPage } from "@/components/vela/growth";
import { seoHead, seoPage } from "@/lib/vela/growth";

export const Route = createFileRoute("/dating-ohne-ki")({
  head: () => seoHead(seoPage("/dating-ohne-ki")),
  component: DatingOhneKi,
});

function DatingOhneKi() {
  return (
    <InfoPage path="/dating-ohne-ki" kicker="Dating ohne KI" heading="Dating-App ohne KI: Erst schreiben, dann sehen">
      <p>Die meisten Dating-Apps lassen dich in Sekunden über ein Foto entscheiden – und ein Algorithmus sortiert dich vor. Vela dreht das um: Du lernst Menschen zuerst über ihre Worte kennen.</p>
      <Block title="So funktioniert Vela">
        <p>Jedes Profil beginnt mit Sätzen, nicht mit Selfies. Das Foto bleibt verschleiert, bis ihr beide je 3 echte Nachrichten geschrieben habt. Erst dann seht ihr euch.</p>
      </Block>
      <Block title="Ohne KI – wirklich">
        <p>Vela schreibt keine Nachrichten für dich, erfindet keine Profile und bewertet dich nicht mit einem Attraktivitäts-Score. Was du liest, hat ein Mensch geschrieben.</p>
      </Block>
      <Block title="Für wen ist das?">
        <p>Für alle ab 18, die keine Lust mehr auf endloses Wischen haben und lieber ein echtes Gespräch führen, bevor es ums Aussehen geht.</p>
      </Block>
      <Block title="Kostenlos im Browser">
        <p>Vela läuft direkt im Browser auf Handy und Computer. Du kannst es mit einem Tipp auf deinen Home-Bildschirm legen – ohne Store und ohne Download.</p>
      </Block>
    </InfoPage>
  );
}
