/**
 * Configuration de la mesure d'audience.
 *
 * L'identifiant GA4 n'est pas un secret : il peut vivre dans le dépôt. On garde
 * quand même la priorité à la variable d'environnement pour pouvoir tester une
 * autre propriété sans toucher au code.
 */
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_ID ?? "G-998CG8JQEJ";

/** Jeton de vérification Search Console, méthode « balise HTML ». */
export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GSC_TOKEN ?? "TlVzwqRwXwnej9BHbAojNf2BZqcSZ8Dq7CgO4s4oB_Q";

/** Clé publique de consentement stockée côté navigateur. */
export const CONSENT_KEY = "sd-consent";

export type EventParams = Record<string, string | number | boolean>;

type QueuedEvent = [name: string, params: EventParams];

type GtagWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
  /** File d'attente locale des événements partis avant `gtag`. */
  __sdQueue?: QueuedEvent[];
};

/** Vrai si le visiteur a accepté la mesure d'audience dans ce navigateur. */
export function hasConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(CONSENT_KEY) === "granted";
  } catch {
    return false;
  }
}

/**
 * Envoie un événement GA4 depuis le client.
 *
 * Le chargeur de `components/site/analytics.tsx` n'installe `window.gtag`
 * qu'après consentement, et le script Google arrive **après l'hydratation** :
 * un événement émis au montage d'un composant (ouverture d'un outil, résultat
 * immédiat) tombait donc dans le vide, et GA4 ne voyait jamais les outils.
 * On met ces événements en file locale, rejouée par `flushEvents()` dès que
 * `gtag` existe. Sans consentement, rien n'est conservé ni envoyé.
 */
export function trackEvent(name: string, params: EventParams = {}): void {
  if (typeof window === "undefined") return;
  const win = window as GtagWindow;
  if (typeof win.gtag === "function") {
    win.gtag("event", name, params);
    return;
  }
  if (!hasConsent()) return;
  win.__sdQueue = win.__sdQueue ?? [];
  win.__sdQueue.push([name, params]);
}

/**
 * Rejoue les événements mis en attente avant le chargement de `gtag`.
 * Appelé par le chargeur Analytics quand les scripts GA4 sont prêts.
 */
export function flushEvents(): void {
  if (typeof window === "undefined") return;
  const win = window as GtagWindow;
  const queue = win.__sdQueue;
  if (!queue || queue.length === 0) return;
  const gtag = win.gtag;
  if (typeof gtag !== "function") return;
  win.__sdQueue = [];
  for (const [name, params] of queue) {
    gtag("event", name, params);
  }
}
