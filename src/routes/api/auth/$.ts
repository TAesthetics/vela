import { createFileRoute } from "@tanstack/react-router";
import { auth, authRateLimitEnabled } from "@/lib/auth/server";
import { getSql } from "@/lib/db";
import {
  authRateLimited,
  emailVariantRejected,
  signInEmailOf,
  verificationMailAddressOf,
  verificationMailLimited,
  weakPasswordRejected,
  withSignInAccountLimit,
} from "@/lib/vela/auth-guard.server";

export const Route = createFileRoute("/api/auth/$")({
  server: {
    handlers: {
      GET: ({ request }) => auth.handler(request),
      POST: async ({ request }) => {
        if (authRateLimitEnabled) {
          const limited = await authRateLimited(request, getSql);
          if (limited) return limited;
          const mailTo = await verificationMailAddressOf(request);
          if (mailTo) {
            const tooMany = await verificationMailLimited(mailTo, getSql);
            if (tooMany) return tooMany;
          }
          const email = await signInEmailOf(request);
          if (email) return withSignInAccountLimit(email, getSql, () => auth.handler(request));
        }
        // Also in the preview: a guessable new password is refused everywhere.
        const weak = await weakPasswordRejected(request);
        if (weak) return weak;
        // One inbox, one account (m.i.a@gmail.com = mia@gmail.com), also in the preview.
        const variant = await emailVariantRejected(request, getSql);
        if (variant) return variant;
        return auth.handler(request);
      },
    },
  },
});
