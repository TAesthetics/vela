import { useCallback, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  createPasswordResetLink,
  decideIdCheck,
  liftRuleBan,
  loadAdmin,
  loadReportContext,
  resolveReport,
  type AdminData,
  type AdminResetLink,
} from "@/lib/vela/admin-api";
import { REPORT_REASONS, orbitLabel, type Orbit } from "@/lib/vela/data";
import type { ReportContext } from "@/lib/vela/report-context";

export const Route = createFileRoute("/admin/age")({
  head: () => ({ meta: [{ title: "Altersprüfung – Vela Admin" }, { name: "robots", content: "noindex" }] }),
  component: AdminAge,
});

function reasonLabel(id: string) {
  return REPORT_REASONS.find((reason) => reason.id === id)?.label ?? id;
}

function when(isoDate: string) {
  return isoDate ? new Date(isoDate).toLocaleString("de-AT") : "";
}

/** Apple (1.2) expects reports to be handled within 24 hours. */
const REPORT_DEADLINE_HOURS = 24;

function waiting(isoDate: string) {
  const hours = isoDate ? (Date.now() - new Date(isoDate).getTime()) / 3_600_000 : 0;
  if (!Number.isFinite(hours) || hours < 0) return null;
  const left = REPORT_DEADLINE_HOURS - hours;
  const label = hours < 1 ? "wartet < 1 Std." : `wartet ${Math.floor(hours)} Std.`;
  if (left <= 0) return { label: `${label} · über 24 Std.!`, urgent: true };
  if (left <= 4) return { label: `${label} · noch ${Math.ceil(left)} Std.`, urgent: true };
  return { label, urgent: false };
}

function AdminAge() {
  const [data, setData] = useState<AdminData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    try {
      setData(await loadAdmin());
    } catch {
      setError("Nicht angemeldet oder kein Zugriff.");
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  async function act(run: () => Promise<AdminData>) {
    if (busy) return;
    setBusy(true);
    try {
      setData(await run());
    } finally {
      setBusy(false);
    }
  }

  if (error) return <Shell><p className="text-muted">{error}</p></Shell>;
  if (!data) return <Shell><p className="text-muted">Lädt…</p></Shell>;
  if (!data.allowed) {
    return (
      <Shell>
        <p className="text-muted">Kein Zugriff. Nur Konten aus ADMIN_USER_IDS bzw. ADMIN_EMAILS (das erste Konto, das sich damit als Admin angemeldet hat) dürfen diese Seite sehen.</p>
      </Shell>
    );
  }

  return (
    <Shell>
      <h2 className="mt-8 font-display text-2xl">Ausweisprüfungen ({data.checks.length})</h2>
      <p className="mt-1 text-xs text-muted">
        Nur Geburtsdatum prüfen. Das Bild wird bei Entscheidung sofort gelöscht, sonst nach 30 Tagen.
      </p>
      <div className="mt-4 grid gap-4">
        {data.checks.length === 0 && <p className="text-sm text-muted">Keine offenen Prüfungen.</p>}
        {data.checks.map((check) => (
          <div key={check.id} className="rounded-2xl border border-line p-4">
            <p className="text-sm">
              {check.name ?? "(ohne Profil)"} · angegeben {check.age ?? "?"} · {when(check.createdAt)}
            </p>
            {check.signals.length > 0 && (
              <p className="mt-1 text-xs text-muted">Hinweise: {check.signals.join(" · ")}</p>
            )}
            {check.image && (
              <img src={check.image} alt="Ausweis" className="mt-3 max-h-96 w-full rounded-xl object-contain" />
            )}
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => void act(() => decideIdCheck({ data: { id: check.id, approve: true } }))}
                className="h-11 flex-1 rounded-full bg-ember text-sm font-medium text-ink"
              >
                18+ bestätigt – entsperren
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void act(() => decideIdCheck({ data: { id: check.id, approve: false } }))}
                className="h-11 flex-1 rounded-full border border-line text-sm"
              >
                Ablehnen – bleibt gesperrt
              </button>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-10 font-display text-2xl">Offene Meldungen ({data.reports.length})</h2>
      <p className="mt-1 text-xs text-muted">Älteste zuerst. Für die App-Stores bitte jede Meldung innerhalb von 24 Stunden bearbeiten.</p>
      <div className="mt-4 grid gap-3">
        {data.reports.length === 0 && <p className="text-sm text-muted">Keine offenen Meldungen.</p>}
        {data.reports.map((report) => (
          <div key={report.id} className="rounded-2xl border border-line p-4">
            <p className="text-sm">
              <span className={report.reason === "minor" ? "text-ember" : ""}>{reasonLabel(report.reason)}</span> ·{" "}
              {report.name ?? report.toUser} · {report.status ?? "kein Profil"} · {when(report.createdAt)}
            </p>
            {report.reporters > 1 && (
              <p className="mt-1 text-xs font-semibold text-ember">Von {report.reporters} verschiedenen Personen gemeldet</p>
            )}
            {(() => {
              const wait = waiting(report.createdAt);
              return wait && <p className={`mt-1 text-xs ${wait.urgent ? "font-semibold text-ember" : "text-muted"}`}>{wait.label}</p>;
            })()}
            {report.details && <p className="mt-1 text-sm text-muted">„{report.details}“</p>}
            <ReportDetails reportId={report.id} />
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => void act(() => resolveReport({ data: { id: report.id, suspend: true } }))}
                className="h-10 flex-1 rounded-full border border-ember text-sm text-ember"
              >
                Sperren (Alter)
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  if (window.confirm(`${report.name ?? "Diese Person"} wegen Regelverstoß sperren? Kein Ausweis-Weg, nur du kannst die Sperre aufheben.`)) {
                    void act(() => resolveReport({ data: { id: report.id, ban: true } }));
                  }
                }}
                className="h-10 flex-1 rounded-full border border-ember text-sm text-ember"
              >
                Sperren (Regelverstoß)
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void act(() => resolveReport({ data: { id: report.id, suspend: false } }))}
                className="h-10 flex-1 rounded-full border border-line text-sm"
              >
                Erledigt
              </button>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-10 font-display text-2xl">Gesperrt wegen Regelverstoß ({data.banned.length})</h2>
      <ul className="mt-4 grid gap-2 text-sm">
        {data.banned.length === 0 && <li className="text-muted">Niemand.</li>}
        {data.banned.map((person) => (
          <li key={person.userId} className="flex items-center gap-3 rounded-xl bg-surface p-3">
            <span className="flex-1">
              {person.name ?? person.userId} · seit {when(person.since)}
            </span>
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                if (window.confirm(`Sperre für ${person.name ?? "diese Person"} aufheben?`)) {
                  void act(() => liftRuleBan({ data: { userId: person.userId } }));
                }
              }}
              className="h-9 rounded-full border border-line px-4 text-xs"
            >
              Aufheben
            </button>
          </li>
        ))}
      </ul>

      <ResetLinkTool />

      <h2 className="mt-10 font-display text-2xl">Alters-Hinweise (letzte 50)</h2>
      <ul className="mt-4 grid gap-2 text-sm">
        {data.flags.map((flag) => (
          <li key={flag.id} className="rounded-xl bg-surface p-3">
            {flag.name ?? flag.userId} · {flag.source} · {flag.action}
            {" · "}{when(flag.createdAt)}
            {flag.signals.length > 0 && <span className="block text-xs text-muted">{flag.signals.join(" · ")}</span>}
          </li>
        ))}
      </ul>

      <h2 className="mt-10 font-display text-2xl">Fehler (letzte 30 Tage)</h2>
      <p className="mt-1 text-xs text-muted">
        Anonyme Absturzberichte aus Web und App sowie unerwartete Server-Fehler (Plattform „server“, z. B. Stripe oder Datenbank), gruppiert. Ohne Nutzer-ID oder IP; Löschung 30 Tage nach dem letzten Auftreten.
      </p>
      <ul className="mt-4 grid gap-2 text-sm">
        {data.errors.length === 0 && <li className="text-muted">Keine Fehler gemeldet.</li>}
        {data.errors.map((err) => (
          <li key={err.fingerprint} className="rounded-xl bg-surface p-3">
            <span className="break-words">{err.message}</span>
            <span className="block text-xs text-muted">
              {err.count}× · {err.platform} · {err.path || "/"}
              {err.release ? ` · ${err.release}` : ""} · zuletzt {when(err.lastSeen)}
            </span>
            {err.stack && (
              <details className="mt-1">
                <summary className="cursor-pointer text-xs text-muted">Stack</summary>
                <pre className="mt-1 overflow-x-auto whitespace-pre-wrap text-[11px] text-muted">{err.stack}</pre>
              </details>
            )}
          </li>
        ))}
      </ul>

      <p className="mt-10 break-all text-xs text-muted">
        Deine Konto-ID: <span className="select-all font-mono">{data.adminUserId}</span>
        <span className="block break-normal">
          Optional als ADMIN_USER_IDS in Vercel eintragen: dann zählt nur noch dieses Konto, nicht die E-Mail-Adresse.
        </span>
      </p>
    </Shell>
  );
}

function ResetLinkTool() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<AdminResetLink | null>(null);
  const [copied, setCopied] = useState(false);

  async function create(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setCopied(false);
    try {
      setResult(await createPasswordResetLink({ data: { email } }));
    } catch {
      setResult({ ok: false, error: "Hat nicht geklappt. Bitte nochmal versuchen." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <h2 className="mt-10 font-display text-2xl">Passwort zurücksetzen</h2>
      <p className="mt-1 text-xs text-muted">
        Nur wenn die Anfrage von genau dieser Konto-Adresse kam. Der Link gilt 24 Stunden und nur einmal; schick ihn
        als Antwort auf diese Mail. Alte Links derselben Person werden ungültig.
      </p>
      <form onSubmit={create} className="mt-4 flex flex-wrap gap-2">
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="E-Mail des Kontos"
          className="h-10 min-w-0 flex-1 rounded-full border border-line bg-surface px-4 text-sm"
        />
        <button type="submit" disabled={busy || !email.trim()} className="h-10 rounded-full border border-line px-4 text-xs disabled:opacity-50">
          {busy ? "…" : "Link erstellen"}
        </button>
      </form>
      {result && !result.ok && <p className="mt-2 text-sm text-ember">{result.error}</p>}
      {result?.ok && (
        <div className="mt-3 rounded-xl bg-surface p-3 text-sm">
          <span className="block break-all font-mono text-xs">{result.link}</span>
          <span className="mt-1 block text-xs text-muted">Gültig bis {when(result.expiresAt)}</span>
          <button
            type="button"
            onClick={() => {
              void navigator.clipboard?.writeText(result.link).then(() => setCopied(true));
            }}
            className="mt-2 h-9 rounded-full border border-line px-4 text-xs"
          >
            {copied ? "Kopiert" : "Kopieren"}
          </button>
        </div>
      )}
    </>
  );
}

/**
 * "Profil & Chat ansehen": loads the reported profile and the chat between the
 * two only when opened, so the list stays light (portraits are up to 120 KB).
 */
function ReportDetails({ reportId }: { reportId: string }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [context, setContext] = useState<ReportContext | null>(null);

  async function toggle() {
    if (open) {
      setOpen(false);
      return;
    }
    setOpen(true);
    if (context?.ok || loading) return;
    setLoading(true);
    try {
      setContext(await loadReportContext({ data: { id: reportId } }));
    } catch {
      setContext({ ok: false, error: "Konnte nicht geladen werden. Versuch es gleich nochmal." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-2">
      <button type="button" onClick={() => void toggle()} aria-expanded={open} className="h-9 text-xs text-muted underline">
        {open ? "Profil & Chat ausblenden" : "Profil & Chat ansehen"}
      </button>
      {open && (
        <div className="mt-2 rounded-xl bg-surface p-3 text-sm">
          {loading && <p className="text-muted">Lädt…</p>}
          {!loading && context && !context.ok && <p className="text-ember">{context.error}</p>}
          {!loading && context?.ok && (
            <>
              {context.profile ? (
                <div className="flex gap-3">
                  {context.profile.photo && (
                    <img src={context.profile.photo} alt="Porträt der gemeldeten Person" className="h-28 w-24 shrink-0 rounded-lg object-cover" />
                  )}
                  <div className="min-w-0">
                    <p className="font-medium">
                      {context.profile.name}
                      {context.profile.age !== null && `, ${context.profile.age}`} · {context.profile.city}
                    </p>
                    <p className="text-xs text-muted">
                      {orbitLabel(context.profile.orbit as Orbit)} · {context.profile.values.join(", ")} · Profil seit {when(context.profile.createdAt)}
                    </p>
                    {context.profile.prompts.map((prompt, index) => (
                      <p key={index} className="mt-2 break-words">
                        <span className="block text-xs text-muted">{prompt.q}</span>
                        {prompt.a}
                      </p>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-muted">Profil inzwischen gelöscht.</p>
              )}
              <p className="mt-4 text-xs text-muted">
                Chat zwischen den beiden
                {context.more ? ` (nur die letzten ${context.messages.length} Nachrichten)` : ""}:
              </p>
              {context.messages.length === 0 && <p className="mt-1 text-muted">Keine Nachrichten.</p>}
              <ul className="mt-1 grid gap-1">
                {context.messages.map((message) => (
                  <li key={message.id} className={message.by === "reported" ? "" : "text-muted"}>
                    <span className="text-xs">
                      {message.by === "reported" ? "Gemeldet" : "Meldende Person"}
                      {message.kind === "note" ? " (Funk-Notiz)" : ""} · {when(message.at)}:
                    </span>{" "}
                    <span className="break-words">{message.text}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="py-safe-page mx-auto min-h-dvh w-full max-w-3xl bg-bg px-6 text-paper">
      <h1 className="font-display text-3xl">Vela · Altersprüfung</h1>
      {children}
    </main>
  );
}
