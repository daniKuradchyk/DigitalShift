"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

type ConsentPreferences = {
  analytics: boolean;
  decided: boolean;
};

type CookieConsentContextValue = {
  preferences: ConsentPreferences;
  hasNonEssentialCookies: boolean;
  shouldShowBanner: boolean;
  preferencesOpen: boolean;
  acceptAll: () => void;
  rejectAll: () => void;
  openPreferences: () => void;
  closePreferences: () => void;
  mounted: boolean;
};

const STORAGE_KEY = "qubelia-cookie-consent";

// Cambia a true cuando añadas cookies no esenciales (por ejemplo, analítica) para mostrar el banner automáticamente.
const HAS_NON_ESSENTIAL_COOKIES = Boolean(process.env.NEXT_PUBLIC_GTM_ID);

/** Sin permiso no queda ninguna cookie de Google Analytics, y la etiqueta ya cargada deja de enviar. */
function dropAnalytics() {
  const domain = window.location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!name.startsWith("_ga")) continue;
    if (name.startsWith("_ga_")) Object.assign(window, { [`ga-disable-G-${name.slice(4)}`]: true });
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
  }
}

function save(preferences: ConsentPreferences) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  } catch {
    // Sin almacenamiento, la decisión vale solo para esta visita.
  }
}

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

export function CookieConsentProvider({ children }: { children: React.ReactNode }) {
  const [preferences, setPreferences] = useState<ConsentPreferences>({ analytics: false, decided: false });
  const [mounted, setMounted] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null");
      if (saved?.decided) {
        setPreferences(saved);
        if (!saved.analytics) dropAnalytics();
      }
    } catch {
      // Almacenamiento bloqueado o valor inválido: se sigue con el estado por defecto.
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && preferences.decided) save(preferences);
  }, [preferences, mounted]);

  const acceptAll = () => {
    setPreferences({ analytics: true, decided: true });
    setPreferencesOpen(false);
  };

  const rejectAll = () => {
    const next = { analytics: false, decided: true };
    const withdrawn = preferences.analytics;
    setPreferences(next);
    setPreferencesOpen(false);
    if (!withdrawn) return;
    // El programa de Google ya está cargado y no se puede descargar: se guarda la decisión y se recarga sin él.
    save(next);
    dropAnalytics();
    window.location.reload();
  };

  const openPreferences = () => setPreferencesOpen(true);
  const closePreferences = () => setPreferencesOpen(false);

  const shouldShowBanner = HAS_NON_ESSENTIAL_COOKIES && !preferences.decided;

  const value = useMemo(
    () => ({
      preferences,
      hasNonEssentialCookies: HAS_NON_ESSENTIAL_COOKIES,
      shouldShowBanner,
      preferencesOpen,
      acceptAll,
      rejectAll,
      openPreferences,
      closePreferences,
      mounted,
    }),
    [preferences, preferencesOpen, shouldShowBanner, mounted]
  );

  return <CookieConsentContext.Provider value={value}>{children}</CookieConsentContext.Provider>;
}

export function useCookieConsent() {
  const context = useContext(CookieConsentContext);
  if (!context) {
    throw new Error("useCookieConsent must be used within a CookieConsentProvider");
  }
  return context;
}
