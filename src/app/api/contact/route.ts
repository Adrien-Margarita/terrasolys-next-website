const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || "contact@enervia.org";
const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || "Enervia <contact@enervia.org>";
const RESEND_API_KEY = process.env.RESEND_API_KEY || "";
const TURNSTILE_SECRET_KEY = process.env.TURNSTILE_SECRET_KEY || "";
const MAX_CONTENT_LENGTH = 12_000;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const PROJECT_TYPES = new Set([
  "Construction",
  "Rénovation toiture",
  "Ombrière",
  "Panneaux au sol",
  "Autre",
]);

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

type ContactPayload = {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  projectType?: unknown;
  message?: unknown;
  company?: unknown;
  turnstileToken?: unknown;
};

function getString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isValidEmail(value: string) {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function sanitizeLine(value: string, maxLength: number) {
  return value.replace(/[\r\n\t]/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function sanitizeMessage(value: string) {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/[^\S\n]+/g, " ")
    .replace(/\n{4,}/g, "\n\n\n")
    .trim()
    .slice(0, 2_000);
}

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const realIp = request.headers.get("x-real-ip")?.trim();

  return forwardedFor || realIp || "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || entry.resetAt <= now) {
    rateLimitStore.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }

  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX_REQUESTS;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function readResponseBody(response: Response) {
  const contentType = response.headers.get("content-type") || "";

  try {
    if (contentType.includes("application/json")) {
      return await response.json();
    }

    return await response.text();
  } catch {
    return null;
  }
}

function getResendErrorMessage(errorBody: unknown) {
  if (!errorBody || typeof errorBody !== "object") return "";

  const body = errorBody as {
    message?: unknown;
    error?: unknown;
    name?: unknown;
  };

  if (typeof body.message === "string") return body.message;
  if (typeof body.error === "string") return body.error;
  if (typeof body.name === "string") return body.name;

  return "";
}

async function verifyTurnstile(token: string, request: Request) {
  const captchaRequired = process.env.NODE_ENV === "production" || Boolean(TURNSTILE_SECRET_KEY);

  if (!captchaRequired) return true;
  if (!TURNSTILE_SECRET_KEY || !token) return false;

  const formData = new FormData();
  formData.append("secret", TURNSTILE_SECRET_KEY);
  formData.append("response", token);

  const ip = getClientIp(request);
  if (ip !== "unknown") {
    formData.append("remoteip", ip);
  }

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: formData,
    });
    const result = (await response.json()) as { success?: boolean };

    return Boolean(result.success);
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_CONTENT_LENGTH) {
    return Response.json({ message: "La demande est trop volumineuse." }, { status: 413 });
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return Response.json(
      { message: "Trop de demandes envoyées. Merci de réessayer plus tard." },
      { status: 429 },
    );
  }

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ message: "Requête invalide." }, { status: 400 });
  }

  if (getString(payload.company)) {
    return Response.json({ message: "Demande envoyée." });
  }

  const name = sanitizeLine(getString(payload.name), 90);
  const phone = sanitizeLine(getString(payload.phone), 32);
  const email = sanitizeLine(getString(payload.email).toLowerCase(), 254);
  const projectType = sanitizeLine(getString(payload.projectType), 40);
  const message = sanitizeMessage(getString(payload.message));
  const turnstileToken = getString(payload.turnstileToken);

  if (!name || !phone || !email || !projectType || !message) {
    return Response.json({ message: "Tous les champs sont requis." }, { status: 400 });
  }

  if (name.length < 2 || message.length < 20) {
    return Response.json({ message: "Merci de compléter votre demande." }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return Response.json({ message: "L'adresse email est invalide." }, { status: 400 });
  }

  if (!/^[+\d\s().-]{8,32}$/.test(phone)) {
    return Response.json({ message: "Le numéro de téléphone est invalide." }, { status: 400 });
  }

  if (!PROJECT_TYPES.has(projectType)) {
    return Response.json({ message: "Le type de projet est invalide." }, { status: 400 });
  }

  const captchaIsValid = await verifyTurnstile(turnstileToken, request);
  if (!captchaIsValid) {
    return Response.json(
      { message: "La vérification anti-spam a échoué. Merci de réessayer." },
      { status: 403 },
    );
  }

  if (!RESEND_API_KEY) {
    return Response.json(
      { message: "Le service d'envoi n'est pas encore configuré." },
      { status: 503 },
    );
  }

  const subject = `${name} - ${projectType}: Nouvelle demande enervia.org`;
  const html = `
    <div style="font-family:Arial,sans-serif;color:#0b2131;line-height:1.5">
      <h1 style="font-size:24px;margin:0 0 18px">Nouvelle demande de contact</h1>
      <p><strong>Nom :</strong> ${escapeHtml(name)}</p>
      <p><strong>Téléphone :</strong> ${escapeHtml(phone)}</p>
      <p><strong>Email :</strong> ${escapeHtml(email)}</p>
      <p><strong>Type de projet :</strong> ${escapeHtml(projectType)}</p>
      <p><strong>Message :</strong></p>
      <div style="white-space:pre-line;border-left:3px solid #204187;padding-left:14px">
        ${escapeHtml(message)}
      </div>
    </div>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL,
      to: [CONTACT_TO_EMAIL],
      reply_to: email,
      subject,
      html,
      text: [
        "Nouvelle demande de contact",
        `Nom : ${name}`,
        `Téléphone : ${phone}`,
        `Email : ${email}`,
        `Type de projet : ${projectType}`,
        "",
        message,
      ].join("\n"),
    }),
  });

  if (!response.ok) {
    const errorBody = await readResponseBody(response);
    const resendErrorMessage = getResendErrorMessage(errorBody);

    console.error("Resend email send failed", {
      status: response.status,
      statusText: response.statusText,
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      error: errorBody,
    });

    const message =
      process.env.NODE_ENV === "production" || !resendErrorMessage
        ? "L'envoi du message a échoué. Vous pouvez nous contacter par email à contact@enervia.org."
        : `Erreur Resend : ${resendErrorMessage}`;

    return Response.json(
      { message },
      { status: 502 },
    );
  }

  return Response.json({ message: "Demande envoyée." });
}
