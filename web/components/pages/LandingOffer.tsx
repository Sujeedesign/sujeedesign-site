import Link from "next/link";
import Faq from "@/components/Faq";
import type { LandingData } from "@/lib/content/landings";
import styles from "./LandingOffer.module.css";

/**
 * Landing de vente (L1 WordPress, L2 Shopify, L3 sur mesure).
 *
 * Une seule grammaire pour les trois pages : accroche, bloc « En bref » repris
 * en tête du FAQPage, grille de prix par niveau, sections d'explication, FAQ,
 * puis renvois internes. Le contenu vient de `lib/content/landings.ts`, la page
 * ne fait que la mise en forme.
 */
export function LandingOffer({ data }: { data: LandingData }) {
  const sommaire = [
    { href: `#${data.grid.id}`, label: "Les formules et les prix" },
    ...data.sections.map((section) => ({ href: `#${section.id}`, label: section.title })),
    { href: "#faq", label: "Questions" },
  ];

  return (
    <>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <p className="kick">{data.kicker}</p>
            <h1 className={styles.titre}>{data.h1}</h1>
            <p className="intro">{data.lead}</p>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <div className="sec-head rv">
            <div className="sec-num">En bref</div>
            <div>
              <h2>{data.aeo.question}</h2>
              <p>{data.aeo.answer}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id={data.grid.id}>
        <div className="wrap">
          <div className="sec-head rv">
            <div className="sec-num">Prix</div>
            <div>
              <h2>{data.grid.title}</h2>
              <p>{data.grid.intro}</p>
            </div>
          </div>

          <div className={styles.grid}>
            {data.grid.tiers.map((tier) => (
              <article
                key={tier.name}
                className={`${styles.card}${tier.featured ? ` ${styles.featured}` : ""}`}
              >
                <header className={styles.cardHead}>
                  <h3>{tier.name}</h3>
                  <p className={styles.price}>
                    {tier.price}
                    <span className={styles.priceNote}> HT</span>
                  </p>
                  <p className={styles.delay}>{tier.delay}</p>
                </header>
                <p className={styles.forWho}>{tier.forWho}</p>
                <ul className={styles.list}>
                  {tier.included.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {tier.notIncluded?.length ? (
                  <div className={styles.excluded}>
                    <p className={styles.excludedTitle}>Non compris</p>
                    <ul className={styles.listMuted}>
                      {tier.notIncluded.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
          <p className={styles.note}>{data.grid.note}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className={styles.conteneur}>
            <div className={`legal ${styles.legalInner}`}>
              <nav className="toc" aria-label="Sommaire de la page">
                {sommaire.map((item) => (
                  <a key={item.href} href={item.href}>
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="prose">
                {data.sections.map((section) => (
                  <section key={section.id} id={section.id} className={styles.bloc}>
                    <h2>{section.title}</h2>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                    ))}
                    {section.list?.length ? (
                      <dl className={styles.facteurs}>
                        {section.list.map((item) => (
                          <div key={item.title} className={styles.facteur}>
                            <dt>{item.title}</dt>
                            <dd>{item.text}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}
                  </section>
                ))}

                <Faq items={data.faq.map((item) => ({ ...item }))} title="Questions fréquentes" />
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="section">
        <div className="wrap">
          <div className={styles.related}>
            <h2 className={styles.relatedTitle}>Pour aller plus loin</h2>
            <ul className={styles.relatedList}>
              {data.related.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
