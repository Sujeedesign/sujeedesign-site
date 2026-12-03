import Link from "next/link";
import Faq from "@/components/Faq";
import type { TarifsData } from "@/lib/content/guides-tarifs";
import styles from "./GuideTarifs.module.css";

/**
 * Guide de prix (P9 identité, P10 charte).
 *
 * Même grammaire que les autres guides de prix du site : accroche, bloc
 * « En bref » repris en tête du FAQPage, tableau des fourchettes de marché,
 * tableau des prix du studio, facteurs de variation, temps de travail, FAQ,
 * puis renvois internes. Tout le contenu vient de `lib/content/guides-tarifs.ts`.
 */
export function GuideTarifs({ data }: { data: TarifsData }) {
  const sommaire = [
    { href: `#${data.market.id}`, label: data.market.title },
    { href: `#${data.tiers.id}`, label: data.tiers.title },
    { href: `#${data.factors.id}`, label: data.factors.title },
    { href: `#${data.method.id}`, label: data.method.title },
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
                <h2 id={data.market.id}>{data.market.title}</h2>
                <p>{data.market.intro}</p>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <caption className={styles.caption}>{data.market.caption}</caption>
                    <thead>
                      <tr>
                        <th scope="col">{data.market.head[0]}</th>
                        <th scope="col" className={styles.price}>
                          {data.market.head[1]}
                        </th>
                        <th scope="col">{data.market.head[2]}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.market.rows.map((row) => (
                        <tr key={row.label}>
                          <th scope="row">{row.label}</th>
                          <td data-label={data.market.head[1]} className={styles.price}>
                            {row.range}
                          </td>
                          <td data-label={data.market.head[2]}>{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>{data.market.after}</p>

                <h2 id={data.tiers.id}>{data.tiers.title}</h2>
                <p>{data.tiers.intro}</p>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <caption className={styles.caption}>{data.tiers.caption}</caption>
                    <thead>
                      <tr>
                        <th scope="col">Offre</th>
                        <th scope="col" className={styles.price}>
                          Prix de départ
                        </th>
                        <th scope="col">Ce qui est inclus</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.tiers.rows.map((row) => (
                        <tr key={row.offre}>
                          <th scope="row">{row.offre}</th>
                          <td data-label="Prix de départ" className={styles.price}>
                            {row.prix}
                          </td>
                          <td data-label="Ce qui est inclus">{row.contenu}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className={styles.note}>{data.tiers.note}</p>

                <h2 id={data.factors.id}>{data.factors.title}</h2>
                <p>{data.factors.intro}</p>
                <dl className={styles.facteurs}>
                  {data.factors.items.map((item) => (
                    <div key={item.title} className={styles.facteur}>
                      <dt>{item.title}</dt>
                      <dd>{item.text}</dd>
                    </div>
                  ))}
                </dl>

                <h2 id={data.method.id}>{data.method.title}</h2>
                {data.method.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}

                <Faq items={data.faq.map((item) => ({ ...item }))} />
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
