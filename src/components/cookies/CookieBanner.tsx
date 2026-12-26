"use client";

import React from "react";
import Link from "next/link";
import Button from "@/components/common/Button";
import { useCookieConsent } from "./CookieConsentProvider";

export default function CookieBanner() {
  const {
    hasNonEssentialCookies,
    shouldShowBanner,
    preferencesOpen,
    acceptAll,
    rejectAll,
    closePreferences,
    mounted,
  } = useCookieConsent();

  // Si no hay cookies no esenciales configuradas, el banner solo se muestra si el usuario abre "Configurar cookies" desde el footer.
  const shouldRender = (hasNonEssentialCookies && shouldShowBanner) || preferencesOpen;

  if (!mounted || !shouldRender) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-1.5 sm:p-4" role="region" aria-label="Cookies">
      <div className="mx-auto flex max-w-3xl items-center gap-3 rounded-[4px] border border-line-strong bg-page px-3 py-2 shadow-[var(--shadow-md)] sm:gap-6 sm:px-4 sm:py-3">
        <p className="flex-1 text-xs leading-snug text-soft sm:text-sm">
          {hasNonEssentialCookies
            ? "Con tu permiso, medimos las visitas con cookies de Google Analytics. Puedes retirarlo al pie de la web. "
            : "Esta web no usa cookies. "}
          <Link className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-brand" href="/legal/cookies">
            Política de cookies
          </Link>
        </p>
        {/* En el móvil van uno sobre otro: la banda queda baja y no tapa el botón de la portada. */}
        <div className="flex gap-2 max-sm:flex-col max-sm:gap-1">
          {hasNonEssentialCookies ? (
            <>
              <Button type="button" variant="ghost" size="sm" className="max-sm:h-7.5 max-sm:px-3.5! max-sm:py-0!" onClick={rejectAll}>
                Rechazar
              </Button>
              <Button type="button" variant="ghost" size="sm" className="max-sm:h-7.5 max-sm:px-3.5! max-sm:py-0!" onClick={acceptAll}>
                Aceptar
              </Button>
            </>
          ) : (
            <Button type="button" variant="ghost" size="sm" onClick={closePreferences}>
              Cerrar
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
