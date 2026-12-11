"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import {
  OPTIONS_SITE,
  PROJETS,
  computeSiteBudget,
  formatEuro,
  formatRange,
  type OptionSiteId,
  type ProjetId,
} from "@/lib/budget-site";
import { routes } from "@/lib/routes";
import styles from "./BudgetIdentityCalculator.module.css";

/**
 * Calculateur de budget site web.
 *
 * Même grammaire que le calculateur d'identité : un point de départ, des options,
 * une fourchette recalculée à chaque clic. Seul le calcul est côté client ; les
 * textes, les tableaux et la FAQ de la page sont rendus par le serveur. Aucune
 * valeur ne quitte le navigateur, aucun stockage, aucun cookie.
 */
export function BudgetSiteCalculator() {
  const [projet, setProjet] = useState<ProjetId | null>(null);
  const [options, setOptions] = useState<OptionSiteId[]>([]);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  const result = useMemo(() => computeSiteBudget(projet, options), [projet, options]);

  const openedRef = useRef(false);
  const resultRef = useRef<string>("");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    setMounted(true);
    trackEvent("calculateur_site_ouvert", { page: routes.calculateurBudgetSite });
  }, []);

  useEffect(() => {
    if (!result) return;
    const signature = `${result.range.low}-${result.range.high}`;
    if (signature === resultRef.current) return;
    resultRef.current = signature;
    trackEvent("calculateur_site_resultat", {
      page: routes.calculateurBudgetSite,
      montant: signature,
      projet: result.lines[0]?.id ?? "",
      options: result.lines.length - 1,
    });
  }, [result]);

  useEffect(() => () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);
  }, []);

  function chooseProjet(next: ProjetId) {
    setProjet(next);
    setCopied(false);
  }

  function toggleOption(id: OptionSiteId, checked: boolean) {
    setOptions((current) => (checked ? [...current, id] : current.filter((item) => item !== id)));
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

  const optionsLocked = projet === null;

  return (
    <div className={styles.calculator}>
      <fieldset className={styles.step}>
        <legend className={styles.legend}>
          <span className={styles.stepNumber}>Étape 1</span> Quel site vous faut-il ?
        </legend>
        <div className={styles.optionsList}>
          {PROJETS.map((item) => (
            <label key={item.id} className={styles.option}>
              <input
                type="radio"
                name="site-projet"
                value={item.id}
                checked={projet === item.id}
                onChange={() => chooseProjet(item.id)}
                className={styles.input}
              />
              <span className={styles.optionBody}>
                <span className={styles.optionLabel}>{item.label}</span>
                <span className={styles.optionNote}>{item.note}</span>
              </span>
              <span className={styles.optionPrice}>{formatRange(item.range)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles.step}>
        <legend className={styles.legend}>
          <span className={styles.stepNumber}>Étape 2</span> Qu&apos;ajoutez-vous ?
        </legend>
        {optionsLocked ? (
          <p className={styles.hint} id="site-options-hint">
            Choisissez d&apos;abord un point de départ à l&apos;étape 1 : les options s&apos;ajoutent
            au projet retenu.
          </p>
        ) : null}
        <div className={styles.optionsList}>
          {OPTIONS_SITE.map((item) => {
            const checked = options.includes(item.id);
            return (
              <label key={item.id} className={styles.option}>
                <input
                  type="checkbox"
                  name="site-options"
                  value={item.id}
                  checked={checked}
                  disabled={optionsLocked}
                  onChange={(event) => toggleOption(item.id, event.currentTarget.checked)}
                  className={styles.input}
                />
                <span className={styles.optionBody}>
                  <span className={styles.optionLabel}>{item.label}</span>
                  <span className={styles.optionNote}>option</span>
                </span>
                <span className={styles.optionPrice}>+ {formatRange(item.range)}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <section className={styles.step} aria-labelledby="site-resultat">
        <h3 className={styles.legend} id="site-resultat">
          <span className={styles.stepNumber}>Étape 3</span> Votre fourchette
        </h3>

        <div className={styles.result}>
          <div role="status" aria-live="polite" aria-atomic="true" className={styles.resultText}>
            {result ? (
              <>
                <p className={styles.total}>
                  entre <strong>{formatEuro(result.range.low)}</strong> et{" "}
                  <strong>{formatEuro(result.range.high)}</strong>
                </p>

                <ul className={styles.detail}>
                  {result.lines.map((line) => (
                    <li key={line.id} className={styles.detailLine}>
                      <span>{line.label}</span>
                      <span className={styles.detailPrice}>{formatRange(line.range)}</span>
                    </li>
                  ))}
                </ul>

                <p className={styles.context}>
                  Le devis final dépend des contenus que vous fournissez, du nombre de modèles de
                  pages et des allers-retours : cette fourchette situe le budget, elle ne
                  l&apos;engage pas. Les montants sont hors taxes, hors hébergement et hors
                  abonnements.
                </p>
              </>
            ) : (
              <>
                <noscript>
                  <p className={styles.empty}>
                    Activez JavaScript pour lancer le calcul. Le détail des paliers et des options
                    reste lisible plus bas.
                  </p>
                </noscript>
                {mounted ? <p className={styles.empty}>Choisissez un point de départ</p> : null}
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
                    trackEvent("calculateur_site_cta_contact", {
                      fourchette: `${result.range.low}-${result.range.high}`,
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
            Activez JavaScript pour lancer le calcul. Les fourchettes de chaque palier et de chaque
            option restent lisibles dans les tableaux ci-dessus.
          </p>
        </noscript>
      </section>
    </div>
  );
}
