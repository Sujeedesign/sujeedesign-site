import { animate, inView, scroll, stagger } from "motion";

/**
 * Couche Motion du site : remplace l'animation CSS d'apparition par des
 * animations JS interruptibles (ressorts), et ajoute les gestes (survol,
 * aimantation) ainsi que la parallaxe du hero.
 *
 * Pourquoi en JS plutôt qu'en CSS : une animation interrompue au scroll
 * reprend proprement, les éléments déjà visibles ne rejouent pas, et on peut
 * cascader les grilles sans écrire un délai par enfant.
 *
 * Règles tenues ici : on n'anime que `opacity` et `transform`, jamais les
 * dimensions, et tout est neutralisé si l'utilisateur a demandé moins de
 * mouvement (`prefers-reduced-motion`).
 *
 * Ce module n'est plus importé statiquement : `motion-boot.tsx` le charge
 * après l'événement `load` puis au repos. `motion` (78 Ko bruts) sort donc du
 * bundle initial sans que les apparitions disparaissent : `site.js` a déjà
 * révélé en CSS les `.rv` visibles à ce moment-là, et les blocs encore sous la
 * ligne de flottaison sont précisément ceux que cette couche anime.
 */

const EASE = [0.19, 1, 0.22, 1] as const;
const RISE = 26;

/** Branche la couche Motion sur le document. Renvoie la fonction d'arrêt. */
export function startSiteMotion(pathname: string): () => void {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // La route est relancée à chaque navigation interne par `motion-boot.tsx` :
  // le module repart de la page courante, pas de la précédente.
  void pathname;

  const stops: Array<() => void> = [];
  const cleanups: Array<() => void> = [];
  const seen = new WeakSet<HTMLElement>();
  let cancelled = false;

  /* ---------- 1. Apparitions ---------- */

  const showInstantly = (targets: HTMLElement[]) => {
    targets.forEach((t) => {
      t.style.opacity = "";
      t.style.transform = "";
      t.classList.add("in", "is-in");
    });
  };

  const reveal = (el: HTMLElement) => {
    if (seen.has(el)) return;
    // `site.js` a déjà révélé ce bloc (classe posée par son observateur, ou
    // tout de suite si le mouvement est réduit). Le reprendre ici le ferait
    // disparaître puis remonter : on le laisse tel quel.
    if (el.classList.contains("in") || el.classList.contains("is-in")) {
      seen.add(el);
      return;
    }
    // Ne pas marquer « vue » un bloc encore replié : il serait exclu des
    // passes suivantes et resterait à l'opacité 0 du CSS `.rv`.
    if (el.offsetParent === null && el.getBoundingClientRect().height === 0) return;
    seen.add(el);

    // Une grille cascade ses enfants ; un bloc simple s'anime d'un coup.
    // `data-stagger` est rare dans le markup : on détecte aussi les
    // conteneurs en `display:grid` avec plusieurs enfants directs, ce qui
    // couvre les grilles de cartes sans toucher au HTML.
    const kids = Array.from(el.children) as HTMLElement[];
    const isGrid = getComputedStyle(el).display.includes("grid");
    const cascade =
      kids.length > 1 &&
      (el.hasAttribute("data-stagger") ||
        (isGrid && kids.length >= 3 && !kids.some((k) => k.classList.contains("rv"))));
    const targets = cascade ? kids : [el];

    // Le conteneur peut lui-même porter `.rv` (opacité 0 en CSS) : on
    // l'affiche, sinon ses enfants animés restent invisibles.
    if (cascade) el.style.opacity = "1";

    targets.forEach((t) => {
      t.style.transition = "none";
    });

    if (reduced) {
      showInstantly(targets);
      return;
    }

    targets.forEach((t) => {
      t.style.opacity = "0";
      t.style.transform = `translate3d(0, ${RISE}px, 0)`;
      t.style.willChange = "opacity, transform";
    });

    const stop = inView(
      el,
      () => {
        animate(
          targets,
          {
            opacity: [0, 1],
            transform: [`translate3d(0, ${RISE}px, 0)`, "translate3d(0, 0px, 0)"],
          },
          {
            duration: 0.9,
            delay: cascade ? stagger(0.07) : 0,
            ease: EASE,
          },
        ).finished.then(() => {
          if (cancelled) return;
          targets.forEach((t) => {
            t.style.willChange = "";
          });
        });
        stop();
      },
      { amount: 0.1, margin: "0px 0px -8% 0px" },
    );
    stops.push(stop);
  };

  const scanReveals = () => {
    document
      .querySelectorAll<HTMLElement>(
        ".rv, [data-stagger], .numbers:not([data-stagger]), .steps, .ab-facts",
      )
      .forEach(reveal);
  };

  scanReveals();
  // anim.js pose `data-stagger` après coup, et React peut monter des blocs
  // en streaming : deux passes tardives rattrapent le retard.
  const lateScan = [400, 1200].map((ms) => window.setTimeout(scanReveals, ms));

  // Filet de sécurité : si un bloc est resté invisible (script tiers,
  // hydratation tardive, élément déplacé), on l'affiche franchement.
  // Mieux vaut perdre une animation qu'une section du site.
  const safety = window.setTimeout(() => {
    if (cancelled) return;
    document
      .querySelectorAll<HTMLElement>(
        ".rv, [data-stagger], .numbers:not([data-stagger]), .steps, .ab-facts",
      )
      .forEach((el) => {
        if (el.style.opacity || el.style.transform) return;
        if (parseFloat(getComputedStyle(el).opacity) < 0.9) {
          el.style.opacity = "1";
          el.classList.add("in", "is-in");
        }
      });
  }, 2600);

  /* ---------- 2. Survol : cartes et boutons ---------- */

  if (!reduced && canHover) {
    const hoverables = document.querySelectorAll<HTMLElement>(
      "a.case, .rl-svc__card, .rl-card, .btn-fill, .btn-line",
    );
    hoverables.forEach((el) => {
      const enter = () => {
        animate(el, { y: -5 }, { type: "spring", stiffness: 260, damping: 22 });
      };
      const leave = () => {
        animate(el, { y: 0 }, { type: "spring", stiffness: 260, damping: 22 });
      };
      el.addEventListener("pointerenter", enter);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointerenter", enter);
        el.removeEventListener("pointerleave", leave);
      });
    });

    /* ---------- 3. Bouton aimanté du hero ---------- */

    const magnet = document.querySelector<HTMLElement>(".hero__cta");
    if (magnet) {
      const move = (event: PointerEvent) => {
        const r = magnet.getBoundingClientRect();
        const dx = (event.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (event.clientY - (r.top + r.height / 2)) / (r.height / 2);
        animate(
          magnet,
          { x: dx * 7, y: dy * 5 },
          { type: "spring", stiffness: 180, damping: 16 },
        );
      };
      const reset = () => {
        animate(magnet, { x: 0, y: 0 }, { type: "spring", stiffness: 180, damping: 16 });
      };
      magnet.addEventListener("pointermove", move);
      magnet.addEventListener("pointerleave", reset);
      cleanups.push(() => {
        magnet.removeEventListener("pointermove", move);
        magnet.removeEventListener("pointerleave", reset);
      });
    }
  }

  /* ---------- 4. Ouverture : photo et voile ---------- */

  const heroPhoto = document.querySelector<HTMLElement>(".hero--proj .hero__photo");
  const heroVeil = document.querySelector<HTMLElement>(".hero--proj .hero__veil");
  if (!reduced) {
    if (heroPhoto) {
      animate(
        heroPhoto,
        { transform: ["scale(1.07)", "scale(1)"] },
        { duration: 1.8, ease: EASE },
      );
    }
    if (heroVeil) {
      animate(heroVeil, { opacity: [0, 1] }, { duration: 1.1, ease: "easeOut" });
    }

    // Léger recul de la photo quand on descend : donne de la profondeur
    // sans déplacer le bloc (aucun bord ne se découvre).
    const heroEl = document.querySelector<HTMLElement>(".hero--proj");
    const bg = heroEl?.querySelector<HTMLElement>(".hero__bg");
    if (bg && heroEl) {
      stops.push(
        scroll(
          animate(bg, { scale: [1, 1.08] }, { ease: "linear" }),
          { target: heroEl, offset: ["start start", "end start"] },
        ),
      );
    }
  }

  return () => {
    cancelled = true;
    lateScan.forEach((id) => window.clearTimeout(id));
    window.clearTimeout(safety);
    stops.forEach((stop) => {
      try {
        stop();
      } catch {
        /* déjà arrêté */
      }
    });
    cleanups.forEach((fn) => fn());
  };
}
