import type { CookieOptions } from "express";
import { SESSION_DURATION_MS } from "../../use-cases";

export const SESSION_COOKIE = "sessionId";

// httpOnly : illisible en JavaScript (protège contre le vol par XSS)
// sameSite lax : le cookie n'est pas envoyé par les formulaires d'autres sites (CSRF)
// secure : uniquement en HTTPS, activé en production
export const sessionCookieOptions: CookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

export const sessionCookieMaxAge = SESSION_DURATION_MS;
