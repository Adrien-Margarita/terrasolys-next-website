"use client";

import React from "react";
import Script from "next/script";

type CloudflareTurnstileProps = {
  className?: string;
  onVerify: (token: string) => void;
  resetKey?: number;
  siteKey: string;
  theme?: "auto" | "dark" | "light";
};

export default function CloudflareTurnstile({
  className,
  onVerify,
  resetKey = 0,
  siteKey,
  theme = "light",
}: CloudflareTurnstileProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const widgetIdRef = React.useRef("");
  const lastResetKeyRef = React.useRef(resetKey);
  const [scriptReady, setScriptReady] = React.useState(
    () => typeof window !== "undefined" && Boolean(window.turnstile?.render),
  );

  React.useEffect(() => {
    if (!siteKey || !scriptReady || !containerRef.current || !window.turnstile?.render) {
      return undefined;
    }

    if (widgetIdRef.current) {
      return undefined;
    }

    widgetIdRef.current = window.turnstile.render(containerRef.current, {
      sitekey: siteKey,
      theme,
      size: "normal",
      callback: onVerify,
      "expired-callback": () => onVerify(""),
      "error-callback": () => onVerify(""),
    });

    return () => {
      if (widgetIdRef.current && window.turnstile?.remove) {
        window.turnstile.remove(widgetIdRef.current);
      }

      widgetIdRef.current = "";
    };
  }, [onVerify, scriptReady, siteKey, theme]);

  React.useEffect(() => {
    if (!widgetIdRef.current) return;
    if (lastResetKeyRef.current === resetKey) return;

    lastResetKeyRef.current = resetKey;
    onVerify("");
    window.turnstile?.reset(widgetIdRef.current);
  }, [onVerify, resetKey]);

  if (!siteKey) {
    return (
      <p className="rounded-[10px] bg-amber-50 px-3 py-2 text-[13px] leading-[1.35] text-amber-800">
        Protection anti-spam à configurer avant mise en ligne.
      </p>
    );
  }

  return (
    <>
      <Script
        id="cloudflare-turnstile-script"
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onLoad={() => setScriptReady(true)}
        onReady={() => setScriptReady(true)}
      />
      <div ref={containerRef} className={className} />
    </>
  );
}
