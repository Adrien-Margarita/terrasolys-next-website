"use client";

import React from "react";

const CONSENT_COOKIE_NAME = "enervia_cookie_consent";
const CONSENT_MAX_AGE = 60 * 60 * 24 * 183;

type ConsentValue = "accepted" | "refused";

function readConsent(): ConsentValue | null {
  if (typeof document === "undefined") return null;

  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${CONSENT_COOKIE_NAME}=`));

  const value = cookie?.split("=")[1];

  return value === "accepted" || value === "refused" ? value : null;
}

function writeConsent(value: ConsentValue) {
  document.cookie = `${CONSENT_COOKIE_NAME}=${value}; Max-Age=${CONSENT_MAX_AGE}; Path=/; SameSite=Lax`;

  window.gtag?.("consent", "update", {
    analytics_storage: value === "accepted" ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });

  window.dispatchEvent(
    new CustomEvent("enervia:cookie-consent", {
      detail: {
        analytics: value === "accepted",
      },
    }),
  );
}

export default function CookieConsent() {
  const [isReady, setIsReady] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = React.useState(false);

  React.useEffect(() => {
    queueMicrotask(() => {
      const currentConsent = readConsent();

      setAnalyticsEnabled(currentConsent === "accepted");
      setIsOpen(currentConsent === null);
      setIsReady(true);
    });
  }, []);

  React.useEffect(() => {
    const openPreferences = () => {
      setAnalyticsEnabled(readConsent() === "accepted");
      setIsOpen(true);
    };

    window.addEventListener("enervia:open-cookie-preferences", openPreferences);

    return () => {
      window.removeEventListener("enervia:open-cookie-preferences", openPreferences);
    };
  }, []);

  const saveConsent = (value: ConsentValue) => {
    writeConsent(value);
    setAnalyticsEnabled(value === "accepted");
    setIsOpen(false);
  };

  const savePreferences = () => {
    saveConsent(analyticsEnabled ? "accepted" : "refused");
  };

  if (!isReady) return null;

  return (
    <>
      {isOpen ? (
        <div className="fixed inset-x-0 bottom-0 z-[10000] px-[14px] pb-[14px] md:px-6 md:pb-6">
          <div className="mx-auto grid max-w-[980px] gap-5 rounded-[18px] border border-white/14 bg-cyprus p-5 text-white shadow-[0_30px_90px_rgba(0,0,0,0.32)] md:grid-cols-[minmax(0,1fr)_auto] md:p-6">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-primary">
                Cookies
              </p>
              <h2 className="mt-3 text-[24px] font-semibold leading-[1.05] tracking-[-0.03em]">
                Paramétrer mes préférences
              </h2>
              <p className="mt-3 max-w-[640px] text-[15px] leading-[1.5] text-white/68">
                Nous utilisons des cookies pour garantir le bon fonctionnement du site,
                mesurer son audience et améliorer votre expérience. Vous pouvez accepter,
                refuser ou personnaliser vos préférences à tout moment.
              </p>

              <label className="mt-5 flex cursor-pointer items-center justify-between gap-4 rounded-[14px] border border-white/12 bg-white/8 p-4">
                <span>
                  <span className="block text-[15px] font-semibold">Mesure d&apos;audience</span>
                  <span className="mt-1 block text-[14px] leading-[1.4] text-white/60">
                    Autoriser les cookies de mesure d&apos;audience.
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(event) => setAnalyticsEnabled(event.target.checked)}
                  className="size-5 accent-primary"
                />
              </label>
            </div>

            <div className="flex flex-col gap-2 md:w-[220px] md:justify-end">
              <button
                type="button"
                onClick={() => saveConsent("accepted")}
                className="rounded-full bg-primary px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-white hover:text-cyprus"
              >
                Tout accepter
              </button>
              <button
                type="button"
                onClick={() => saveConsent("refused")}
                className="rounded-full border border-white/16 px-5 py-3 text-[15px] font-semibold text-white/78 transition hover:border-white hover:text-white"
              >
                Tout refuser
              </button>
              <button
                type="button"
                onClick={savePreferences}
                className="rounded-full bg-white px-5 py-3 text-[15px] font-semibold text-cyprus transition hover:bg-mist"
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      ) : null}

    </>
  );
}
