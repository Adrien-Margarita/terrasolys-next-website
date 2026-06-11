"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import React from "react";
import { gaMeasurementId } from "@/lib/site";

const CONSENT_COOKIE_NAME = "enervia_cookie_consent";

type ConsentDetail = {
  analytics: boolean;
};

function hasAnalyticsConsent() {
  if (typeof document === "undefined") return false;

  return document.cookie
    .split("; ")
    .some((cookie) => cookie === `${CONSENT_COOKIE_NAME}=accepted`);
}

export default function GoogleAnalytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [analyticsAllowed, setAnalyticsAllowed] = React.useState(false);

  React.useEffect(() => {
    queueMicrotask(() => {
      setAnalyticsAllowed(hasAnalyticsConsent());
    });

    const handleConsentChange = (event: Event) => {
      const detail = (event as CustomEvent<ConsentDetail>).detail;
      setAnalyticsAllowed(Boolean(detail?.analytics));
    };

    window.addEventListener("enervia:cookie-consent", handleConsentChange);

    return () => {
      window.removeEventListener("enervia:cookie-consent", handleConsentChange);
    };
  }, []);

  React.useEffect(() => {
    if (!analyticsAllowed || !gaMeasurementId || typeof window === "undefined") return;

    window.gtag?.("event", "page_view", {
      page_path: `${pathname}${searchParams.size ? `?${searchParams.toString()}` : ""}`,
      page_title: document.title,
    });
  }, [analyticsAllowed, pathname, searchParams]);

  if (!analyticsAllowed || !gaMeasurementId) return null;

  return (
    <>
      <Script
        id="enervia-ga4-consent"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = window.gtag || gtag;
            gtag('consent', 'default', {
              analytics_storage: 'granted',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied'
            });
            gtag('js', new Date());
            gtag('config', '${gaMeasurementId}', {
              anonymize_ip: true,
              send_page_view: false
            });
          `,
        }}
      />
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
        strategy="afterInteractive"
      />
    </>
  );
}
