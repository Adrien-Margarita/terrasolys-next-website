export {};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    turnstile?: {
      render?: (
        container: string | HTMLElement,
        options: {
          sitekey: string;
          theme?: "auto" | "dark" | "light";
          size?: "compact" | "flexible" | "normal";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        },
      ) => string;
      remove?: (widgetId: string) => void;
      reset: (widgetId?: string) => void;
    };
  }
}
