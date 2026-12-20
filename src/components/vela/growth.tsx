import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { isNativeApp } from "@/lib/native";
import { cn } from "@/components/vela/ui";
import { LegalLinks } from "@/components/vela/legal";
import {
  INSTALL_DISMISS_KEY, STORY_TEXT, SITE_URL, SEO_PAGES, inviteMessage, installMode, isIosDevice, shareData,
  whatsappShareUrl, type InstallMode,
} from "@/lib/vela/growth";

type PromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

let deferred: PromptEvent | null = null;
const listeners = new Set<() => void>();

/** Registers the service worker once (web only) and keeps the install prompt for later. */
export function PwaSetup() {
  useEffect(() => {
    if (isNativeApp() || !("serviceWorker" in navigator) || import.meta.env.DEV) return;
    void navigator.serviceWorker.register("/sw.js").catch(() => undefined);
  }, []);
  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      deferred = e as PromptEvent;
      listeners.forEach((l) => l());
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);
  return null;
}

function readDismissed() {
  try {
    return localStorage.getItem(INSTALL_DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

/** Subtle, dismissible "install as app" hint. Never shown in the installed app or native shell. */
export function InstallHint({ className }: { className?: string }) {
  const [mode, setMode] = useState<InstallMode>("hidden");
  useEffect(() => {
    const update = () =>
      setMode(
        installMode({
          standalone:
            window.matchMedia?.("(display-mode: standalone)").matches ||
            (navigator as Navigator & { standalone?: boolean }).standalone === true,
          native: isNativeApp(),
          dismissed: readDismissed(),
          hasPrompt: deferred !== null,
          ios: isIosDevice(navigator.userAgent, navigator.maxTouchPoints),
        }),
      );
    update();
    listeners.add(update);
    return () => void listeners.delete(update);
  }, []);
  if (mode === "hidden") return null;
  const dismiss = () => {
    try {
      localStorage.setItem(INSTALL_DISMISS_KEY, "1");
    } catch {
      /* ignore */
    }
    setMode("hidden");
  };
  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    await deferred.userChoice.catch(() => undefined);
    deferred = null;
    dismiss();
  };
  return (
    <div className={cn("flex items-center gap-3 rounded-2xl border border-line bg-surface p-3 text-sm", className)} role="note">
      <p className="flex-1 text-paper/90">
        {mode === "prompt" ? "Vela als App auf deinen Home-Bildschirm legen – gratis, ohne Store." : "Als App: Teilen → „Zum Home-Bildschirm“."}
      </p>
      {mode === "prompt" && (
        <button type="button" onClick={() => void install()} className="h-9 rounded-full bg-ember px-4 text-ink">
          Installieren
        </button>
      )}
      <button type="button" onClick={dismiss} aria-label="Hinweis schließen" className="h-9 px-2 text-muted">
        ✕
      </button>
    </div>
  );
}

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/** "Vela teilen": native share sheet when available, otherwise copy / WhatsApp / story text. Nothing is tracked. */
export function ShareVela({ className }: { className?: string }) {
  const [copied, setCopied] = useState<"link" | "story" | null>(null);
  const [canShare, setCanShare] = useState(false);
  useEffect(() => setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function"), []);
  const flash = async (kind: "link" | "story", text: string) => {
    if (await copy(text)) {
      setCopied(kind);
      setTimeout(() => setCopied(null), 1800);
    }
  };
  return (
    <section className={cn("rounded-3xl border border-line bg-surface p-4", className)} aria-label="Vela teilen">
      <h2 className="font-display text-xl text-paper">Freunde einladen</h2>
      <p className="mt-1 text-sm text-muted">Kennst du jemanden, der lieber erst schreibt und dann sieht? Teil Vela.</p>
      <div className="mt-3 grid gap-2">
        {canShare && (
          <button
            type="button"
            onClick={() => void navigator.share(shareData()).catch(() => undefined)}
            className="h-11 rounded-full bg-ember text-ink"
          >
            Vela teilen
          </button>
        )}
        <div className="grid grid-cols-2 gap-2">
          <button type="button" onClick={() => void flash("link", SITE_URL)} className="h-11 rounded-full border border-line text-paper">
            {copied === "link" ? "Kopiert!" : "Link kopieren"}
          </button>
          <a
            href={whatsappShareUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-11 place-items-center rounded-full border border-line text-paper"
          >
            WhatsApp
          </a>
        </div>
        <button type="button" onClick={() => void flash("story", STORY_TEXT)} className="h-11 text-sm text-muted underline-offset-4 hover:underline">
          {copied === "story" ? "Kopiert!" : "Text für Story/Status kopieren"}
        </button>
      </div>
      <span className="sr-only">{inviteMessage()}</span>
    </section>
  );
}

export function InfoLinks({ className }: { className?: string }) {
  return (
    <nav aria-label="Über Vela" className={cn("flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted", className)}>
      <Link to="/dating-ohne-ki" className="underline-offset-4 hover:underline">Dating ohne KI</Link>
      <Link to="/slow-dating-salzburg" className="underline-offset-4 hover:underline">Slow Dating Salzburg</Link>
      <Link to="/open-source-dating-app" className="underline-offset-4 hover:underline">Open Source</Link>
      <Link to="/blog" className="underline-offset-4 hover:underline">Blog</Link>
    </nav>
  );
}

export function InfoPage({ path, kicker, heading, children }: { path: string; kicker: string; heading: string; children: ReactNode }) {
  return (
    <main className="py-safe-page mx-auto min-h-dvh w-full max-w-2xl bg-bg px-6 text-paper">
      <Link to="/" className="text-sm text-muted underline-offset-4 hover:underline">← Zu Vela</Link>
      <p className="mt-8 text-xs uppercase tracking-[0.2em] text-ember">{kicker}</p>
      <h1 className="mt-2 font-display text-4xl leading-tight">{heading}</h1>
      <div className="mt-8 grid gap-6 text-base leading-relaxed text-paper/90">{children}</div>
      <Link to="/" className="mt-10 inline-grid h-12 place-items-center rounded-full bg-ember px-6 text-ink">
        Vela kostenlos im Browser öffnen
      </Link>
      <InstallHint className="mt-6" />
      <ShareVela className="mt-6" />
      <nav aria-label="Mehr über Vela" className="mt-10 grid gap-2 text-sm">
        {SEO_PAGES.filter((p) => p.path !== path).map((p) => (
          <a key={p.path} href={p.path} className="text-muted underline-offset-4 hover:underline">
            {p.title.replace(" – Vela", "")} →
          </a>
        ))}
        <Link to="/blog" className="text-muted underline-offset-4 hover:underline">
          Alle Artikel im Vela Blog →
        </Link>
      </nav>
      <LegalLinks className="mt-10" />
    </main>
  );
}

export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-2">
      <h2 className="font-display text-2xl text-paper">{title}</h2>
      {children}
    </section>
  );
}
