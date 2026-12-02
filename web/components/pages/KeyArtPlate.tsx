import type { Actor } from "./keyartV3";
import { FORMAT_BY_KEY, type FormatKey, type FramingKey } from "./keyartV3";

/**
 * Aperçu de composition : une planche vectorielle qui montre le cadrage, le
 * format et la palette. Ce n'est pas l'image finale, seulement le contrôle du
 * cadre avant génération.
 */

/* Hauteur de la figure en fraction de la planche, et ordonnée des pieds.
   Contrainte : baseline - scale reste > 0, sinon la tête sort du cadre. */
const FRAMING_SCALE: Record<FramingKey, number> = {
  wide: 0.55,
  american: 1.29,
  waist: 1.93,
  close: 4.5,
  full: 0.88,
};

const FRAMING_BASELINE: Record<FramingKey, number> = {
  wide: 0.72,
  american: 1.38,
  waist: 2.01,
  close: 4.55,
  full: 0.95,
};

/** Silhouette debout, pieds à y=900, tête à y=0. */
function Figure({ type, accent }: { type: Actor["silhouette"]; accent: string }) {
  const legs =
    type === "gown"
      ? "M-64 424 L-132 892 L132 892 L64 424 Z"
      : "M-62 424 L-52 892 L-10 892 L-14 424 Z M14 424 L10 892 L52 892 L62 424 Z";

  return (
    <g>
      <ellipse cx="0" cy="898" rx={type === "gown" ? 150 : 96} ry="16" fill="#191432" opacity="0.55" />

      <path d={legs} fill="#241D3E" />
      <path
        d="M-92 168 C-52 140 52 140 92 168 L74 302 L64 430 L-64 430 L-74 302 Z"
        fill="#241D3E"
      />
      <path d="M-92 168 L-112 258 L-98 344 L-80 340 L-84 254 Z" fill="#241D3E" />
      <path d="M92 168 L112 258 L98 344 L80 340 L84 254 Z" fill="#241D3E" />
      <rect x="-19" y="112" width="38" height="42" rx="8" fill="#241D3E" />
      <ellipse cx="0" cy="64" rx="46" ry="54" fill="#241D3E" />

      {type === "gown" ? (
        <>
          <path d="M-34 24 C-34 -4 -12 -14 0 -14 C12 -14 34 -4 34 24 Z" fill="#241D3E" />
          <path d="M44 430 L86 700 L58 704 L30 448 Z" fill={accent} opacity="0.5" />
        </>
      ) : null}

      {type === "driver" ? (
        <g>
          <path d="M84 250 L124 320 L110 340 L66 274 Z" fill="#241D3E" />
          <circle cx="132" cy="352" r="40" fill="#241D3E" stroke={accent} strokeWidth="3" />
          <path d="M104 352 h56" stroke={accent} strokeWidth="3" opacity="0.7" />
        </g>
      ) : null}

      {type === "rickshaw" ? (
        <path
          d="M-92 168 C-40 186 40 186 92 168 L104 206 C40 226 -40 226 -104 206 Z"
          fill={accent}
          opacity="0.4"
        />
      ) : null}

      {/* lumière de contour, côté gauche uniquement */}
      <path
        d="M-30 22 C-42 34 -46 48 -46 58 C-52 96 -66 130 -92 168 L-74 302 L-64 430 L-56 700 L-52 892"
        fill="none"
        stroke={accent}
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.9"
      />
    </g>
  );
}

function Backdrop({ type, h, accent }: { type: Actor["silhouette"]; h: number; accent: string }) {
  const base = h * 0.62;
  const dark = "#3A3163";
  const darker = "#2E2750";

  if (type === "driver") {
    return (
      <g>
        {/* tribune vide, à gauche */}
        <g fill={dark}>
          <rect x="-20" y={base - h * 0.2} width="150" height={h * 0.2} />
          <rect x="140" y={base - h * 0.15} width="90" height={h * 0.15} fill={darker} />
          <rect
            x="-20"
            y={base - h * 0.06}
            width="250"
            height={h * 0.02}
            fill="#E6DAD6"
            opacity="0.08"
          />
        </g>
        {/* muret des stands */}
        <rect x="0" y={base - h * 0.028} width="1000" height={h * 0.028} fill={darker} />
        {/* voiture, posée sur la ligne d'horizon */}
        <g fill="#2A2348">
          <path
            d={`M560 ${base} L566 ${base - h * 0.03} L650 ${base - h * 0.036} L700 ${base - h * 0.075} L820 ${base - h * 0.078} L862 ${base - h * 0.03} L880 ${base} Z`}
          />
          <rect x="640" y={base - h * 0.118} width="215" height={h * 0.012} rx="3" />
          <rect x="656" y={base - h * 0.112} width="10" height={h * 0.018} />
          <rect x="828" y={base - h * 0.112} width="10" height={h * 0.018} />
          <path
            d={`M700 ${base - h * 0.074} L820 ${base - h * 0.076} L842 ${base - h * 0.04} L700 ${base - h * 0.038} Z`}
            fill="#4B4176"
          />
          <circle cx="640" cy={base} r={h * 0.021} fill="#1D1836" />
          <circle cx="828" cy={base} r={h * 0.021} fill="#1D1836" />
        </g>
        <path
          d={`M560 ${base - h * 0.03} L880 ${base - h * 0.03}`}
          stroke={accent}
          strokeWidth="2"
          opacity="0.35"
        />
      </g>
    );
  }

  if (type === "rickshaw") {
    return (
      <g>
        <g fill={dark}>
          <rect x="40" y={base - h * 0.19} width="70" height={h * 0.19} />
          <rect x="120" y={base - h * 0.13} width="52" height={h * 0.13} fill={darker} />
          <rect x="760" y={base - h * 0.16} width="86" height={h * 0.16} />
          <rect x="856" y={base - h * 0.1} width="60" height={h * 0.1} fill={darker} />
        </g>
        <g stroke={dark} fill="none" strokeLinecap="round">
          <path
            d={`M36 ${base} C44 ${base - h * 0.16} 40 ${base - h * 0.26} 24 ${base - h * 0.34}`}
            strokeWidth="9"
          />
          <path d={`M24 ${base - h * 0.34} q-44 -18 -74 2`} strokeWidth="7" />
          <path d={`M24 ${base - h * 0.34} q44 -22 78 -2`} strokeWidth="7" />
          <path d={`M24 ${base - h * 0.34} q-6 -34 -34 -46`} strokeWidth="7" />
          <path d={`M24 ${base - h * 0.34} q16 -32 44 -40`} strokeWidth="7" />
        </g>
        <g>
          <path
            d={`M612 ${base} L616 ${base - h * 0.1} Q620 ${base - h * 0.15} 672 ${base - h * 0.15} L742 ${base - h * 0.15} Q790 ${base - h * 0.15} 796 ${base - h * 0.09} L806 ${base} Z`}
            fill="#2A2348"
          />
          <path
            d={`M636 ${base - h * 0.132} L636 ${base - h * 0.082} L716 ${base - h * 0.082} L716 ${base - h * 0.132} Z`}
            fill="#6E62A0"
            opacity="0.55"
          />
          <rect x="612" y={base - h * 0.04} width="196" height="4" fill={accent} opacity="0.5" />
          <circle cx="644" cy={base - h * 0.008} r={h * 0.019} fill="#1D1836" />
          <circle cx="778" cy={base - h * 0.008} r={h * 0.019} fill="#1D1836" />
        </g>
        <g stroke="#E6DAD6" strokeWidth="1.4" opacity="0.22">
          <path
            d={`M0 ${base - h * 0.3} Q500 ${base - h * 0.24} 1000 ${base - h * 0.31}`}
            fill="none"
          />
          <path
            d={`M0 ${base - h * 0.27} Q500 ${base - h * 0.21} 1000 ${base - h * 0.28}`}
            fill="none"
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <g fill={dark}>
        <rect x="-10" y={base - h * 0.1} width="80" height={h * 0.1} />
        <rect x="78" y={base - h * 0.16} width="62" height={h * 0.16} fill={darker} />
        <rect x="148" y={base - h * 0.07} width="90" height={h * 0.07} />
        <rect x="700" y={base - h * 0.13} width="74" height={h * 0.13} fill={darker} />
        <rect x="782" y={base - h * 0.19} width="64" height={h * 0.19} />
        <rect x="854" y={base - h * 0.09} width="90" height={h * 0.09} fill={darker} />
        <rect x="944" y={base - h * 0.15} width="70" height={h * 0.15} />
      </g>
      <rect x="-10" y={base - h * 0.035} width="1020" height={h * 0.01} fill={darker} />
      <g stroke={darker} strokeWidth="3">
        {[60, 180, 300, 660, 780, 920].map((x) => (
          <path key={x} d={`M${x} ${base - h * 0.035} v${h * 0.028}`} />
        ))}
      </g>
      <g fill="#1D1836">
        <path
          d={`M780 ${base} L786 ${base - h * 0.026} L840 ${base - h * 0.032} L866 ${base - h * 0.058} L930 ${base - h * 0.058} L946 ${base - h * 0.026} L956 ${base} Z`}
        />
        <path
          d={`M866 ${base - h * 0.03} L870 ${base - h * 0.09} L884 ${base - h * 0.088} L890 ${base - h * 0.028} Z`}
        />
        <circle cx="824" cy={base - h * 0.002} r={h * 0.014} />
        <circle cx="930" cy={base - h * 0.002} r={h * 0.014} />
      </g>
    </g>
  );
}

export function KeyArtPlate({
  actor,
  framing,
  format,
  label,
  idPrefix = "plate",
  className,
}: {
  actor: Actor;
  framing: FramingKey;
  format: FormatKey;
  label: string;
  idPrefix?: string;
  className?: string;
}) {
  const ratio = FORMAT_BY_KEY(format).ratio;
  const skyId = `${idPrefix}-sky`;
  const groundId = `${idPrefix}-ground`;
  const w = 1000;
  const h = Math.round(w / ratio);
  const horizon = h * 0.62;
  const scale = (h * FRAMING_SCALE[framing]) / 900;
  const baseY = h * FRAMING_BASELINE[framing];

  return (
    <svg
      className={className}
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
    >
      <defs>
        <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2C2650" />
          <stop offset="38%" stopColor="#524981" />
          <stop offset="72%" stopColor="#8A7CB0" />
          <stop offset="92%" stopColor="#C9B6C4" />
          <stop offset="100%" stopColor="#E6DAD6" />
        </linearGradient>
        <linearGradient id={groundId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5A4F83" />
          <stop offset="30%" stopColor="#3A3163" />
          <stop offset="100%" stopColor="#1E1937" />
        </linearGradient>
      </defs>

      <rect width={w} height={h} fill={`url(#${skyId})`} />
      <circle cx={w * 0.62} cy={horizon - h * 0.115} r={h * 0.105} fill={actor.accent} opacity="0.95" />
      <circle cx={w * 0.62} cy={horizon - h * 0.115} r={h * 0.15} fill={actor.accent} opacity="0.14" />
      <rect x="0" y={horizon - h * 0.03} width={w} height={h * 0.03} fill="#E6DAD6" opacity="0.12" />

      <Backdrop type={actor.silhouette} h={h} accent={actor.accent} />

      <rect x="0" y={horizon} width={w} height={h - horizon} fill={`url(#${groundId})`} />
      <rect x="0" y={horizon} width={w} height="2.5" fill="#E6DAD6" opacity="0.45" />
      <g fill="#E6DAD6">
        <rect x={w * 0.14} y={horizon + h * 0.012} width={w * 0.56} height={h * 0.005} opacity="0.14" />
        <rect x={w * 0.3} y={horizon + h * 0.04} width={w * 0.4} height={h * 0.0035} opacity="0.1" />
        <rect x={w * 0.08} y={horizon + h * 0.085} width={w * 0.7} height={h * 0.0025} opacity="0.07" />
      </g>

      <g transform={`translate(${w / 2} ${baseY}) scale(${scale}) translate(0 -900)`}>
        <Figure type={actor.silhouette} accent={actor.accent} />
      </g>

      {/* repères de cadrage */}
      <g stroke="#E6DAD6" strokeWidth="1" opacity="0.26">
        <path d={`M0 ${h * 0.08} h30 M0 ${h * 0.08} v30`} fill="none" />
        <path d={`M${w} ${h * 0.08} h-30 M${w} ${h * 0.08} v30`} fill="none" />
        <path d={`M0 ${h * 0.92} h30 M0 ${h * 0.92} v-30`} fill="none" />
        <path d={`M${w} ${h * 0.92} h-30 M${w} ${h * 0.92} v-30`} fill="none" />
      </g>
    </svg>
  );
}
