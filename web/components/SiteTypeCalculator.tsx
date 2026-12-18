"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { findFormule, TYPES_SITE, type TypeSiteId } from "@/lib/site-types";
import { routes } from "@/lib/routes";
import styles from "./BudgetIdentityCalculator.module.css";

/**
 * Calculateur de prix par type de site (P6).
 *
 * Deux choix, un résultat : le type de projet, puis la formule. Le calcul est
 * une simple lecture de la grille `lib/site-types.ts` ; toute la partie
 * éditoriale (tableaux, méthode, FAQ) est rendue par le serveur. Aucune valeur
 * ne quitte le navigateur, aucun stockage, aucun cookie.
 */
export function SiteTypeCalculator() {
  const [typeId, setTypeId] = useState<TypeSiteId | null>(null);
  const [index, setIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  const type = useMemo(() => TYPES_SITE.find((item) => item.id === typeId) ?? null, [typeId]);
  const result = useMemo(() => findFormule(typeId, index), [typeId, index]);

  const openedRef = useRef(false);
  const resultRef = useRef("");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    setMounted(true);
    trackEvent("calculateur_site_type_ouvert", { page: routes.calculateurSiteInternet });
  }, []);

  useEffect(() => {
    if (!result) return;
    const signature = `${result.type.id}-${result.formule.id}`;
    if (signature === resultRef.current) return;
    resultRef.current = signature;
    trackEvent("calculateur_site_type_resultat", {
      page: routes.calculateurSiteInternet,
      type: result.type.id,
      formule: result.formule.nom,
      prix: result.formule.prix,
    });
  }, [result]);

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    [],
  );

  function chooseType(next: TypeSiteId) {
    setTypeId(next);
    setIndex(0);
    setCopied(false);
  }

  async function copyRecap() {
    if (!result) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(result.recap);
      } else {
        const zone = document.createElement("textarea");
        zone.value = result.recap;
        zone.setAttribute("readonly", "");
        zone.style.position = "fixed";
        zone.style.opacity = "0";
        document.body.appendChild(zone);
        zone.select();
        document.execCommand("copy");
        document.body.removeChild(zone);
      }
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={styles.calculator}>
      <fieldset className={styles.step}>
        <legend className={styles.legend}>
          <span className={styles.stepNumber}>Étape 1</span> Quel type de site ?
        </legend>
        <div className={styles.optionsList}>
          {TYPES_SITE.map((item) => (
            <label key={item.id} className={styles.option}>
              <input
                type="radio"
                name="site-type"
                value={item.id}
                checked={typeId === item.id}
                onChange={() => chooseType(item.id)}
                className={styles.input}
              />
              <span className={styles.optionBody}>
                <span className={styles.optionLabel}>{item.label}</span>
                <span className={styles.optionNote}>{item.note}</span>
              </span>
              <span className={styles.optionPrice}>{item.marche}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles.step}>
        <legend className={styles.legend}>
          <span className={styles.stepNumber}>Étape 2</span> Quelle formule ?
        </legend>
        {type ? (
          <div className={styles.optionsList}>
            {type.formules.map((item, position) => (
              <label key={item.id} className={styles.option}>
                <input
                  type="radio"
                  name="site-formule"
                  value={item.id}
                  checked={index === position}
                  onChange={() => {
                    setIndex(position);
                    setCopied(false);
                  }}
                  className={styles.input}
                />
                <span className={styles.optionBody}>
                  <span className={styles.optionLabel}>{item.nom}</span>
                  <span className={styles.optionNote}>{item.delai}</span>
                </span>
                <span className={styles.optionPrice}>{item.prix}</span>
              </label>
            ))}
          </div>
        ) : (
          <p className={styles.hint} id="site-formule-hint">
            Choisissez d&apos;abord un type de site à l&apos;étape 1 : les formules du studio
            s&apos;affichent ensuite.
          </p>
        )}
      </fieldset>

      <section className={styles.step} aria-labelledby="site-type-resultat">
        <h3 className={styles.legend} id="site-type-resultat">
          <span className={styles.stepNumber}>Étape 3</span> La fourchette
        </h3>

        <div className={styles.result}>
          <div role="status" aria-live="polite" aria-atomic="true" className={styles.resultText}>
            {result ? (
              <>
                <p className={styles.total}>
                  <strong>{result.formule.prix}</strong> HT
                </p>
                <p className={styles.context}>
                  {result.type.short} · {result.formule.nom} · délai {result.formule.delai}
                </p>
                <ul className={styles.detail}>
                  {result.formule.inclus.map((ligne) => (
                    <li key={ligne} className={styles.detailLine}>
                      <span>{ligne}</span>
                    </li>
                  ))}
                </ul>
                <p className={styles.context}>
                  {result.formule.pourQui} Repère de marché : {result.type.marche}. Montants hors
                  taxes, hors hébergement, domaine et abonnements, qui restent à votre nom.
                </p>
              </>
            ) : (
              <>
                <noscript>
                  <p className={styles.empty}>
                    Activez JavaScript pour afficher la formule. Les fourchettes par type restent
                    lisibles dans les tableaux ci-dessous.
                  </p>
                </noscript>
                {mounted ? <p className={styles.empty}>Choisissez un type de site</p> : null}
              </>
            )}
          </div>

          {result ? (
            <>
              <div className={styles.actions}>
                <Link
                  href={routes.contact}
                  className={`btn-fill ${styles.action}`}
                  onClick={() =>
                    trackEvent("calculateur_site_type_cta_contact", {
                      type: result.type.id,
                      formule: result.formule.nom,
                    })
                  }
                >
                  Envoyer ce périmètre à Sujee
                </Link>
                <button
                  type="button"
                  className={`btn-line ${styles.action} ${styles.secondary}`}
                  onClick={copyRecap}
                >
                  Copier le récapitulatif
                </button>
              </div>
              <p className={styles.copyStatus} aria-live="polite">
                {copied ? "Récapitulatif copié dans le presse-papiers." : ""}
              </p>
            </>
          ) : null}
        </div>

        <noscript>
          <p className={styles.hint}>
            Activez JavaScript pour afficher la formule choisie. Les fourchettes de chaque type et
            de chaque niveau restent lisibles dans les tableaux ci-dessous.
          </p>
        </noscript>
      </section>
    </div>
  );
}
