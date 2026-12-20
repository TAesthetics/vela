import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { NativeShell } from "@/components/native-shell";
import { ErrorReporter } from "@/components/error-reporter";
import { PwaSetup } from "@/components/vela/growth";
import appCss from "../styles.css?url";

const APP_NAME = "Vela";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, viewport-fit=cover",
      },
      { title: "Vela — Erst der Satz" },
      {
        name: "description",
        content:
          "Vela ist Dating, das mit einem Satz beginnt. Das Gesicht kommt erst nach dem Gespräch.",
      },
      { name: "theme-color", content: "#12100E" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-title", content: "Vela" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Vela" },
      { property: "og:locale", content: "de_AT" },
      { property: "og:title", content: "Vela — Erst kennenlernen, dann sehen" },
      {
        property: "og:description",
        content: "Dating ohne KI aus Salzburg: Das Foto bleibt verschleiert, bis ihr beide je 3 echte Nachrichten geschrieben habt.",
      },
      { property: "og:url", content: "https://vela-sable-six.vercel.app/" },
      { property: "og:image", content: "https://vela-sable-six.vercel.app/og.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  component: () => (
    <html lang="de" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <NativeShell />
        <ErrorReporter />
        <PwaSetup />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});

export { APP_NAME };
