"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { CONSENT_KEY, GA_MEASUREMENT_ID, flushEvents } from "@/lib/analytics";

type Choice = "granted" | "denied" | null;

/**
 * Mesure d'audience Google Analytics 4, conditionnée au consentement.
 *
 * Aucun script Google n'est chargé avant un « Accepter » explicite : le choix
 * est conservé dans le navigateur et le bandeau ne réapparaît plus. Sans
 * identifiant de mesure configuré, le composant ne rend rien.
 */
export function Analytics() {
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    const stored = window.localStorage.getItem(CONSENT_KEY);
    setChoice(stored === "granted" ? "granted" : stored === "denied" ? "denied" : null);
    setReady(true);
  }, []);

  // Le bandeau est posé en bas de l'écran et masquerait le bouton du hero sur
  // un petit téléphone. On publie sa hauteur en `--consent-h` pour que le hero
  // remonte son contenu tant qu'il est visible.
  useEffect(() => {
    const root = document.documentElement;
    const node = choice === null ? bannerRef.current : null;
    if (!node) {
      root.style.removeProperty("--consent-h");
      return;
    }
    const setVar = () => {
      const bottom = parseFloat(getComputedStyle(node).bottom) || 0;
      root.style.setProperty("--consent-h", `${Math.round(node.offsetHeight + bottom)}px`);
    };
    setVar();
    const observer = new ResizeObserver(setVar);
    observer.observe(node);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--consent-h");
    };
  }, [choice, ready]);

  function decide(value: "granted" | "denied") {
    window.localStorage.setItem(CONSENT_KEY, value);
    setChoice(value);
  }

  if (!GA_MEASUREMENT_ID || !ready) return null;

  return (
    <>
      {choice === "granted" ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
            onReady={flushEvents}
          />
          <Script id="ga4-init" strategy="afterInteractive" onReady={flushEvents}>
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}

      {choice === null ? (
        <div
          id="cookie-banner"
          ref={bannerRef}
          className="cookie-banner"
          role="dialog"
          aria-label="Mesure d'audience"
          style={{
            position: "fixed",
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 9999,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px 20px",
            padding: "11px clamp(16px,4vw,32px)",
            background: "rgba(242,242,240,.98)",
            color: "#0A0A0B",
            borderTop: "1px solid rgba(10,10,11,.18)",
            fontFamily: '"Space Grotesk",system-ui,sans-serif',
            fontSize: "12.5px",
            lineHeight: 1.5,
          }}
        >
          <p style={{ flex: "0 1 auto", margin: 0 }}>
            Mesure d&apos;audience : un cookie Google Analytics pour savoir quelles pages
            servent. Aucune revente, aucun profilage publicitaire.{" "}
            <a
              href="/mentions-legales"
              style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: "3px" }}
            >
              En savoir plus
            </a>
          </p>
          <div style={{ display: "flex", gap: "10px", flex: "0 0 auto" }}>
            <button
              type="button"
              onClick={() => decide("denied")}
              style={{
                minWidth: "88px",
                padding: "8px 14px",
                background: "transparent",
                color: "#0A0A0B",
                border: "1px solid rgba(10,10,11,.42)",
                borderRadius: "2px",
                font: "inherit",
                cursor: "pointer",
              }}
            >
              Refuser
            </button>
            <button
              type="button"
              onClick={() => decide("granted")}
              style={{
                minWidth: "88px",
                padding: "8px 14px",
                background: "transparent",
                color: "#0A0A0B",
                border: "1px solid rgba(10,10,11,.42)",
                borderRadius: "2px",
                font: "inherit",
                cursor: "pointer",
              }}
            >
              Accepter
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
