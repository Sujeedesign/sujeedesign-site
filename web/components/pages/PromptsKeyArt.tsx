"use client";

import Link from "next/link";
import Faq from "@/components/Faq";
import { routes, serviceHref } from "@/lib/routes";
import { KeyArtComposer } from "./KeyArtComposer";
import { KeyArtLangProvider, KeyArtLangSwitch, useKeyArtLang } from "./KeyArtLang";
import { PromptCopyButton } from "./PromptCopyButton";
import { COMPOSER_VERSION, type Copy } from "./keyartContent";
import {
  ACTORS,
  DEFAULT_FORMAT,
  DEFAULT_FRAMING,
  IMAGE_MODEL,
  LOCKED_BLOCKS,
  buildPrompt,
} from "./keyartV3";
import styles from "./PromptsKeyArt.module.css";

const PALETTE: Array<[string, string]> = [
  ["#6665A8", "periwinkle"],
  ["#524981", "deep violet"],
  ["#7F73B3", "lavender"],
  ["#735270", "mauve"],
  ["#E09FC0", "dusty pink"],
  ["#E6DAD6", "cream"],
];

const HEX_LIST = PALETTE.map(([hex, nom]) => `${nom} ${hex}`).join(", ");

/** Ordre verrouillé des dix blocs ; seuls les textes changent avec la langue. */
const BLOCS: Array<{ ordre: keyof Copy["socle"]["blocs"]; nom: string; locked: boolean; finale?: boolean }> = [
  { ordre: "01", nom: "STYLE MASTER", locked: true },
  { ordre: "02", nom: "FORMAT", locked: false },
  { ordre: "03", nom: "PALETTE", locked: true },
  { ordre: "04", nom: "TECHNIQUE", locked: true },
  { ordre: "05", nom: "NO", locked: true },
  { ordre: "06", nom: "CAMERA", locked: true },
  { ordre: "07", nom: "FRAMING", locked: false },
  { ordre: "08", nom: "SUBJECT", locked: false },
  { ordre: "09", nom: "BACKGROUND", locked: false },
  { ordre: "10", nom: "No text, no logo.", locked: false, finale: true },
];

const GALLERY: Array<{ file: string; slug: keyof Copy["gallery"]["metas"]; titre: string }> = [
  { file: "serie-ajith", slug: "ajith", titre: "Ajith Kumar" },
  { file: "serie-anupama", slug: "anupama", titre: "Anupama Druv" },
  { file: "serie-nayanthara", slug: "nayanthara", titre: "Nayanthara" },
  { file: "serie-trishavijay", slug: "trishavijay", titre: "Trisha & Vijay" },
  { file: "serie-rajini", slug: "rajini", titre: "Rajinikanth" },
  { file: "serie-samantha", slug: "samantha", titre: "Samantha" },
  { file: "serie-trisha", slug: "trisha", titre: "Trisha" },
];

function KeyArtPage() {
  const { c } = useKeyArtLang();

  const serie = ACTORS.map((actor) => ({
    actor,
    copy: c.serie.roles[actor.id as keyof Copy["serie"]["roles"]],
    prompt: buildPrompt({
      format: DEFAULT_FORMAT,
      framing: DEFAULT_FRAMING,
      subject: actor.subject,
      background: actor.background,
    }),
  }));

  return (
    <>
      <KeyArtLangSwitch />

      <header className={styles.hero}>
        <div className="wrap">
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <div className={styles.modelBadge}>
                <span className={styles.modelMark} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                    <path d="M12 1.6l2.3 6.4 6.4 2.3-6.4 2.3L12 19l-2.3-6.4L3.3 10.3l6.4-2.3L12 1.6z" />
                  </svg>
                </span>
                <span className={styles.modelName}>{IMAGE_MODEL}</span>
                <span className={styles.modelTag}>{c.hero.badge}</span>
              </div>
              <p className={styles.kicker}>
                {c.hero.kicker}
                <span className={styles.kickerMore}>
                  {" "}
                  · {c.hero.kickerMore} {COMPOSER_VERSION}
                </span>
              </p>
              <h1 className={styles.heroTitle}>
                {c.hero.titlePre}
                <span>{c.hero.titleAccent}</span>
                {c.hero.titlePost}
              </h1>
              <p className={styles.heroLead}>{c.hero.lead}</p>
              <div className={styles.heroActions}>
                <a className={styles.heroBtn} href="#serie">
                  {c.hero.ctaPrimary} <span aria-hidden="true">↓</span>
                </a>
                <a className={styles.heroLink} href="#composeur">
                  {c.hero.ctaSecondary}
                </a>
              </div>
            </div>
          </div>
        </div>
        <p className={styles.heroCredit}>{c.hero.credit}</p>
      </header>

      <section className={styles.rulesBand} aria-label={c.rules.aria}>
        <div className="wrap">
          <div className={styles.rulesGrid}>
            <div className={styles.rule}>
              <span className={styles.ruleNum}>01</span>
              <div>
                <p className={styles.ruleTitle}>{c.rules.modelTitle}</p>
                <p className={styles.ruleText}>{c.rules.modelText}</p>
              </div>
            </div>
            <div className={styles.rule}>
              <span className={styles.ruleNum}>02</span>
              <div className={styles.ruleBody}>
                <p className={styles.ruleTitle}>{c.rules.refTitle}</p>
                <p className={styles.ruleText}>{c.rules.refText}</p>
                <div className={styles.ruleDlRow}>
                  <img
                    className={styles.ruleThumb}
                    src="/assets/keyart/reference.jpg"
                    alt={c.rules.refAlt}
                    width={160}
                    height={160}
                    loading="lazy"
                  />
                  <a
                    className={styles.ruleDl}
                    href="/assets/keyart/reference.jpg"
                    download="key-art-reference.jpg"
                  >
                    {c.rules.refDl}
                    <span>{c.rules.refMeta}</span>
                  </a>
                </div>
                <p className={styles.ruleText}>{c.rules.credit}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.serieSection} id="serie">
        <div className="wrap">
          <div className={styles.sectionHead}>
            <p className={styles.sectionNum}>{c.serie.num}</p>
            <h2 className={styles.sectionTitle}>{c.serie.title}</h2>
            <p className={styles.sectionLead}>{c.serie.lead}</p>
          </div>

          <div className={styles.serieGrid}>
            {serie.map(({ actor, copy, prompt }, index) => (
              <article key={actor.id} className={styles.serieCard}>
                <div className={styles.serieThumb}>
                  <img
                    src={actor.image}
                    alt={`${actor.nom}: ${copy.scene}.`}
                    width={904}
                    height={1130}
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </div>
                <div className={styles.serieBody}>
                  <p className={styles.serieNum}>
                    {c.serie.plate} {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className={styles.serieName}>{actor.nom}</h3>
                  <p className={styles.serieRole}>{copy.role}</p>
                  <p className={styles.serieScene}>{copy.scene}</p>
                  <PromptCopyButton
                    text={prompt}
                    filename={`prompt-keyart-${actor.id}.txt`}
                    label={c.serie.copy}
                  />
                  <details className={styles.seriePrompt}>
                    <summary>{c.serie.read}</summary>
                    <pre>{prompt}</pre>
                  </details>
                </div>
              </article>
            ))}
          </div>

          <p className={styles.serieNote}>{c.serie.note}</p>
        </div>
      </section>

      <section className={styles.composerSection} id="composeur">
        <div className="wrap">
          <div className={styles.sectionHeadDark}>
            <p className={styles.sectionNum}>{c.composer.num}</p>
            <h2 className={styles.sectionTitleDark}>{c.composer.title}</h2>
            <p className={styles.sectionLeadDark}>{c.composer.lead}</p>
          </div>
          <KeyArtComposer />
        </div>
      </section>

      <section className={styles.socleSection} id="socle">
        <div className="wrap">
          <div className={styles.socleGrid}>
            <div className={styles.socleAside}>
              <p className={styles.sectionNum}>{c.socle.num}</p>
              <h2 className={styles.socleTitle}>{c.socle.title}</h2>
              <p className={styles.socleIntro}>{c.socle.intro}</p>
              <div className={styles.paletteCard}>
                <p className={styles.paletteLabel}>{c.socle.paletteLabel}</p>
                <div className={styles.paletteChips}>
                  {PALETTE.map(([hex, nom]) => (
                    <span key={hex} className={styles.paletteChip}>
                      <span
                        className={styles.paletteDot}
                        style={{ background: hex }}
                        aria-hidden="true"
                      />
                      <span className={styles.paletteHex}>{hex}</span>
                      <span className={styles.paletteName}>{nom}</span>
                    </span>
                  ))}
                </div>
                <PromptCopyButton
                  text={HEX_LIST}
                  filename="palette-keyart.txt"
                  label={c.socle.copyPalette}
                  variant="ghost"
                />
              </div>
            </div>

            <div className={styles.blocList}>
              {BLOCS.map((bloc) => {
                const texte = c.socle.blocs[bloc.ordre];
                return (
                  <div key={bloc.ordre} className={styles.blocRow}>
                    <span className={styles.blocIndex}>{bloc.ordre}</span>
                    <div className={styles.blocContent}>
                      <p className={styles.blocName}>
                        <code>{bloc.nom}</code>
                        <span
                          className={
                            bloc.locked
                              ? styles.tagLocked
                              : bloc.finale
                                ? styles.tagFinale
                                : styles.tagVar
                          }
                        >
                          {bloc.locked
                            ? c.socle.tagLocked
                            : bloc.finale
                              ? c.socle.tagFinal
                              : c.socle.tagVariable}
                        </span>
                      </p>
                      <p className={styles.blocRole}>{texte.role}</p>
                      <p className={styles.blocCasse}>
                        <span>{c.socle.without}</span> {texte.casse}
                      </p>
                    </div>
                  </div>
                );
              })}
              <details className={styles.socleDetails}>
                <summary>{c.socle.details}</summary>
                <div className={styles.socleDetailsBody}>
                  <p>{c.socle.detailsIntro}</p>
                  {LOCKED_BLOCKS.map((bloc) => (
                    <div key={bloc.key} className={styles.socleBloc}>
                      <p className={styles.socleLabel}>
                        <span aria-hidden="true">🔒</span> {bloc.label}
                      </p>
                      <pre>{bloc.text}</pre>
                    </div>
                  ))}
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.gallerySection} id="galerie">
        <div className="wrap">
          <div className={styles.sectionHead}>
            <p className={styles.sectionNum}>{c.gallery.num}</p>
            <h2 className={styles.sectionTitle}>{c.gallery.title}</h2>
            <p className={styles.sectionLead}>{c.gallery.lead}</p>
          </div>

          <div className={styles.wall}>
            {GALLERY.map((item, index) => {
              const slug = item.file.replace("serie-", "");
              const meta = c.gallery.metas[item.slug];
              return (
                <a
                  key={item.file}
                  className={styles.wallCard}
                  href={`/assets/keyart/wide-${slug}.jpg`}
                  download={`key-art-${slug}.jpg`}
                  aria-label={`${c.gallery.dlAria} ${item.titre}, ${meta}, JPEG`}
                >
                  <img
                    src={`/assets/keyart/wide-${slug}.webp`}
                    alt={`${item.titre}, ${meta}.`}
                    width={1600}
                    height={900}
                    loading="lazy"
                  />
                  <span className={styles.wallNum}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.wallBody}>
                    <span className={styles.wallName}>{item.titre}</span>
                    <span className={styles.wallMeta}>{meta}</span>
                  </span>
                  <span className={styles.wallDl}>
                    {c.gallery.dl} <span aria-hidden="true">↓</span>
                  </span>
                </a>
              );
            })}
          </div>

          <p className={styles.galleryNote}>{c.gallery.note}</p>
        </div>
      </section>

      <section className={styles.trapsSection} id="pieges">
        <div className="wrap">
          <div className={styles.sectionHead}>
            <p className={styles.sectionNum}>{c.traps.num}</p>
            <h2 className={styles.sectionTitle}>{c.traps.title}</h2>
            <p className={styles.sectionLead}>{c.traps.lead}</p>
          </div>
          <div className={styles.trapGrid}>
            {c.traps.items.map((item) => (
              <article key={item.symptome} className={styles.trapCard}>
                <h3>{item.symptome}</h3>
                <p className={styles.trapCause}>{item.cause}</p>
                <p className={styles.trapFix}>
                  <span>{c.traps.fix}</span>
                  <code>{item.fix}</code>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.methodSection} id="methode">
        <div className="wrap">
          <div className={styles.methodHead}>
            <p className={styles.sectionNumDark}>{c.method.num}</p>
            <h2 className={styles.sectionTitleDark}>{c.method.title}</h2>
          </div>
          <ol className={styles.methodGrid}>
            {c.method.steps.map((etape) => (
              <li key={etape.num}>
                <span className={styles.methodNum}>{etape.num}</span>
                <h3>{etape.titre}</h3>
                <p>{etape.texte}</p>
              </li>
            ))}
          </ol>
          <p className={styles.methodNote}>
            {c.method.note}
            <Link href={serviceHref("direction-artistique")}>{c.method.linkA}</Link>
            {c.method.noteB}
            <Link href={routes.agentsIa}>{c.method.linkB}</Link>
            {c.method.noteC}
          </p>
        </div>
      </section>

      <section className={styles.faqSection} id="faq">
        <div className="wrap">
          <Faq items={c.faq} title={c.faqTitle} />
        </div>
      </section>

      <section className="cta-section">
        <div className="wrap">
          <div className="bandcta bandcta--dark cta-glow">
            <div className="glow" aria-hidden="true" />
            <div className={styles.ctaCopy}>
              <p>{c.cta.line}</p>
              <p className={styles.ctaText}>{c.cta.text}</p>
            </div>
            <div className={styles.ctaLinks}>
              <Link className="btn-fill btn-fill--light" href={routes.contact}>
                {c.cta.primary} <span aria-hidden="true">↗</span>
              </Link>
              <Link className="btn-line btn-line--light" href={routes.agentsIa}>
                {c.cta.secondary}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.langSpacer} aria-hidden="true" />
    </>
  );
}

export function PromptsKeyArt() {
  return (
    <KeyArtLangProvider>
      <KeyArtPage />
    </KeyArtLangProvider>
  );
}
