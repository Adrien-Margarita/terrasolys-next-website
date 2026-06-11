"use client";

export default function CookiePreferencesLink() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("enervia:open-cookie-preferences"))}
      className="transition hover:text-white"
    >
      Gestion des cookies
    </button>
  );
}
