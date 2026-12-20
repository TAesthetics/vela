import { useEffect, useState } from "react";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { useVela } from "@/lib/vela/store";
import { hasUnread } from "@/lib/vela/data";
import { resendConfirmationMail } from "@/lib/auth/client";
import { Frame, PrimaryButton, Wordmark } from "@/components/vela/ui";
import { useBack } from "@/components/vela/use-back";
import { Onboarding } from "@/components/vela/onboarding";
import { Discover } from "@/components/vela/discover";
import { Celebrate, Chat, MeScreen, Nav, PersonView, Plus, Signals } from "@/components/vela/flows";
import { SignInPanel } from "@/components/vela/signin";
import { Suspended } from "@/components/vela/suspended";

/**
 * E-mail confirmation is on and this account hasn't opened its link: say so
 * above the tabs and offer to send the link again. Disappears by itself once
 * the next sync sees the confirmed address.
 */
function ConfirmEmailBanner({ email }: { email: string | null }) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const resend = async () => {
    if (!email || state === "sending") return;
    setState("sending");
    setError(null);
    try {
      await resendConfirmationMail(email);
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Die Mail ging gerade nicht raus.");
      setState("idle");
    }
  };
  return (
    <div role="status" className="mx-5 mt-4 rounded-2xl border border-ember/40 px-4 py-3 text-sm text-paper">
      <p>
        Bitte bestätige deine E-Mail-Adresse{email ? ` (${email})` : ""} über den Link in unserer Mail. Bis dahin kannst
        du dich umsehen, aber noch keine Funken oder Nachrichten senden.
      </p>
      {state === "sent" ? (
        <p className="mt-2 text-muted">Neue Mail ist unterwegs. Schau auch im Spam-Ordner nach.</p>
      ) : (
        <button
          type="button"
          onClick={() => void resend()}
          disabled={!email || state === "sending"}
          className="mt-2 text-ember underline underline-offset-4 disabled:opacity-50"
        >
          {state === "sending" ? "Sendet…" : "Mail erneut senden"}
        </button>
      )}
      {error && (
        <p role="alert" className="mt-2 text-ember">
          {error}
        </p>
      )}
    </div>
  );
}

type Tab = "discover" | "signals" | "me";
type Screen =
  | { name: "tabs" }
  | { name: "chat"; id: string }
  | { name: "plus" }
  | { name: "person"; id: string };

/** Tracks navigator.onLine so the app can say when the phone has no network. */
function useOnline() {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const update = () => setOnline(navigator.onLine !== false);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  return online;
}

/**
 * Loading screen. With `error` (the first load failed or the refused login
 * could not be signed out, e.g. offline) it says why and offers a retry
 * instead of waiting forever.
 */
function Veil({ error, onRetry }: { error?: string | null; onRetry?: () => void }) {
  return (
    <Frame>
      <div className="grid min-h-0 flex-1 place-items-center px-6">
        <div className="w-full max-w-xs text-center">
          <Wordmark />
          {error ? (
            <>
              <p role="alert" className="mt-3 text-sm text-muted">
                {error}
              </p>
              {onRetry && (
                <div className="mt-6">
                  <PrimaryButton onClick={onRetry}>Nochmal versuchen</PrimaryButton>
                </div>
              )}
            </>
          ) : (
            <p className="mt-3 text-sm text-muted">Der Schleier liegt.</p>
          )}
        </div>
      </div>
    </Frame>
  );
}

export function VelaApp() {
  const { user, isPending } = useCurrentUserState();
  if (isPending) return <Veil />;
  if (!user) {
    return (
      <Frame>
        <div className="pb-safe flex min-h-0 flex-1 flex-col overflow-y-auto px-6 pt-8">
          <SignInPanel />
        </div>
      </Frame>
    );
  }
  return <Authed email={user.primaryEmail} />;
}

function Authed({ email }: { email: string | null }) {
  const ready = useVela((state) => state.ready);
  const emailUnconfirmed = useVela((state) => state.emailUnconfirmed);
  const signedOut = useVela((state) => state.signedOut);
  const loadError = useVela((state) => state.loadError);
  const me = useVela((state) => state.me);
  const suspension = useVela((state) => state.suspension);
  const toast = useVela((state) => state.toast);
  const clearToast = useVela((state) => state.clearToast);
  const celebrate = useVela((state) => state.celebrate);
  const dismissCelebrate = useVela((state) => state.dismissCelebrate);
  const spark = useVela((state) => state.spark);
  const threads = useVela((state) => state.threads);
  const seen = useVela((state) => state.seen);
  const load = useVela((state) => state.load);
  const sync = useVela((state) => state.sync);
  const [tab, setTab] = useState<Tab>("discover");
  const [screen, setScreen] = useState<Screen>({ name: "tabs" });
  const online = useOnline();

  // Android back button: chat, profile and Vela+ go back to the tabs, another
  // tab goes back to Entdecken; only on Entdecken does back leave the app.
  const inMain = ready && !suspension && Boolean(me?.onboarded);
  useBack(inMain && (screen.name !== "tabs" || tab !== "discover"), "screen", () => {
    if (screen.name !== "tabs") setScreen({ name: "tabs" });
    else setTab("discover");
  });

  useEffect(() => {
    void load().catch(() => undefined);
  }, [load]);

  // The first load failed (see loadError): try again by hand, or by itself as
  // soon as the phone is back online.
  const retryLoad = () => {
    useVela.setState({ loadError: null });
    void load().catch(() => undefined);
  };
  useEffect(() => {
    if (ready || !loadError || typeof window === "undefined") return;
    const onOnline = () => {
      useVela.setState({ loadError: null });
      void load().catch(() => undefined);
    };
    window.addEventListener("online", onOnline);
    return () => window.removeEventListener("online", onOnline);
  }, [ready, loadError, load]);

  // Back from the confirmation link in the mail (?email=confirmed, Better Auth
  // adds &error=… when the link was expired or invalid).
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (url.searchParams.get("email") !== "confirmed") return;
    const error = url.searchParams.get("error");
    url.searchParams.delete("email");
    url.searchParams.delete("error");
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    useVela.setState({
      toast: !error
        ? "Danke! Deine E-Mail-Adresse ist bestätigt."
        : error === "TOKEN_EXPIRED"
          ? "Der Link ist abgelaufen. Tipp auf „Mail erneut senden“ für einen neuen."
          : "Der Link hat nicht geklappt. Fordere über „Mail erneut senden“ einen neuen an.",
    });
    void load().catch(() => undefined);
  }, [load]);

  // Back from Stripe Checkout / billing portal (?plus=success|cancel|portal).
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    const result = url.searchParams.get("plus");
    if (!result) return;
    url.searchParams.delete("plus");
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    setScreen({ name: "plus" });
    if (result === "success") {
      useVela.setState({ toast: "Danke! Vela+ wird gleich aktiv." });
      // The webhook usually lands within seconds; reload a few times to pick it up.
      const timers = [2000, 5000, 10000].map((ms) =>
        window.setTimeout(() => void load().catch(() => undefined), ms),
      );
      return () => timers.forEach((timer) => window.clearTimeout(timer));
    }
    if (result === "cancel") useVela.setState({ toast: "Kein Problem, es wurde nichts abgebucht." });
    if (result === "portal") void load().catch(() => undefined);
  }, [load]);

  // Keep chats live without a reload: poll while the app is visible (faster in
  // an open chat) and catch up right away when it comes back to the foreground.
  const inChat = screen.name === "chat";
  useEffect(() => {
    if (!ready || signedOut || typeof document === "undefined") return;
    const tick = () => {
      if (document.visibilityState === "visible" && navigator.onLine !== false) void sync().catch(() => undefined);
    };
    const timer = window.setInterval(tick, inChat ? 8000 : 30000);
    const onVisible = () => {
      if (document.visibilityState === "visible") tick();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);
    // Back online after a dead spot: catch up at once instead of waiting.
    window.addEventListener("online", onVisible);
    return () => {
      window.removeEventListener("online", onVisible);
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
    };
  }, [ready, signedOut, inChat, sync]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => clearToast(), 2600);
    return () => window.clearTimeout(timer);
  }, [toast, clearToast]);

  if (!ready) return <Veil error={loadError} onRetry={retryLoad} />;

  if (suspension) {
    return (
      <Frame overlay={toast ? <div role="status" className="pointer-events-none absolute inset-x-5 top-5 z-50 rounded-full bg-paper px-4 py-3 text-center text-sm text-ink">{toast}</div> : null}>
        <Suspended suspension={suspension} />
      </Frame>
    );
  }

  if (!me?.onboarded) {
    return (
      <Frame>
        <Onboarding />
      </Frame>
    );
  }

  const unread = threads.reduce((count, thread) => {
    return count + (hasUnread(thread, seen[thread.person.id]) ? 1 : 0);
  }, 0);

  const overlay = (
    <>
      {!online && (
        <div
          role="status"
          className="pointer-events-none absolute inset-x-5 top-[calc(env(safe-area-inset-top,0px)+1.25rem)] z-50 rounded-full border border-ember/40 bg-ink px-4 py-2 text-center text-xs text-paper"
        >
          Keine Verbindung. Vela holt alles nach, sobald du wieder Netz hast.
        </div>
      )}
      {toast && (
        <div
          role="status"
          className={`pointer-events-none absolute inset-x-5 ${online ? "top-[calc(env(safe-area-inset-top,0px)+1.25rem)]" : "top-[calc(env(safe-area-inset-top,0px)+4rem)]"} z-50 rounded-full bg-paper px-4 py-3 text-center text-sm text-ink`}
        >
          {toast}
        </div>
      )}
      {celebrate && (
        <Celebrate
          name={celebrate.name}
          mine={me.name || "Du"}
          onLater={dismissCelebrate}
          onWrite={() => {
            dismissCelebrate();
            setScreen({ name: "chat", id: celebrate.id });
          }}
        />
      )}
    </>
  );

  return (
    <Frame
      nav={
        screen.name === "tabs" ? (
          <Nav
            tab={tab}
            unread={unread}
            onChange={(next) => {
              setTab(next);
              setScreen({ name: "tabs" });
            }}
          />
        ) : null
      }
      overlay={overlay}
    >
      {emailUnconfirmed && screen.name === "tabs" && <ConfirmEmailBanner email={email} />}
      {screen.name === "chat" && <Chat id={screen.id} onBack={() => setScreen({ name: "tabs" })} />}
      {screen.name === "plus" && <Plus onBack={() => setScreen({ name: "tabs" })} />}
      {screen.name === "person" && (
        <PersonView
          id={screen.id}
          onBack={() => setScreen({ name: "tabs" })}
          onSpark={(personId, promptId) => {
            void spark(personId, promptId, "").then((result) => {
              if (result === "limit") setScreen({ name: "plus" });
              else setScreen({ name: "tabs" });
            });
          }}
        />
      )}
      {screen.name === "tabs" && tab === "discover" && (
        <Discover onOpenPerson={(id) => setScreen({ name: "person", id })} onPlus={() => setScreen({ name: "plus" })} />
      )}
      {screen.name === "tabs" && tab === "signals" && (
        <Signals
          onChat={(id) => setScreen({ name: "chat", id })}
          onPerson={(id) => setScreen({ name: "person", id })}
          onPlus={() => setScreen({ name: "plus" })}
        />
      )}
      {screen.name === "tabs" && tab === "me" && <MeScreen onPlus={() => setScreen({ name: "plus" })} />}
    </Frame>
  );
}
