export {};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    enerviaTurnstileSuccess?: (token: string) => void;
    enerviaTurnstileExpired?: () => void;
    turnstile?: {
      reset: () => void;
    };
  }
}
