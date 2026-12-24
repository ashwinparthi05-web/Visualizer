import React from 'react';

export const DAY_INK = '#1c2129';
export const DAY_SOFT = '#434a54';
export const DAY_CREAM = '#fffdf8';
export const DAY_SUN = '#ffd84d';
export const DAY_MINT = '#7ee0a8';
export const DAY_SKY = '#8ecbff';
export const DAY_PEACH = '#ffb37a';
export const DAY_CORAL = '#ff7e7e';
export const DAY_BERRY = '#ff9ec4';
export const DAY_GRAPE = '#c3b1ff';

export const NIGHT_BG = '#071326';
export const NIGHT_PANEL = '#0e2442';
export const NIGHT_LINE = '#2a4f7c';
export const NIGHT_CYAN = '#7fd8ff';
export const NIGHT_MINT = '#5ce1c6';
export const NIGHT_AMBER = '#f2b84b';
export const NIGHT_CORAL = '#ff9466';
export const NIGHT_ROSE = '#ff7b9a';
export const NIGHT_VIOLET = '#b9a8ff';
export const NIGHT_WHITE = '#eaf4ff';

/** Tiny expressive blinking cartoon face to give any prop instant personality. */
export const CartoonFace: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  color?: string;
  mood?: 'happy' | 'wink' | 'wow' | 'focus' | 'grin' | 'sweat';
  cheekColor?: string;
  slowBlink?: boolean;
}> = ({
  cx,
  cy,
  scale = 1,
  color = DAY_INK,
  mood = 'happy',
  cheekColor,
  slowBlink = false,
}) => (
  <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
    {cheekColor && (
      <>
        <ellipse cx="-6.2" cy="1.8" rx="2.1" ry="1.2" fill={cheekColor} opacity="0.6" />
        <ellipse cx="6.2" cy="1.8" rx="2.1" ry="1.2" fill={cheekColor} opacity="0.6" />
      </>
    )}
    <g className={slowBlink ? 'pc-eye-blink-slow' : 'pc-eye-blink'}>
      {mood === 'wink' ? (
        <>
          <circle cx="-3.8" cy="-1.2" r="1.45" fill={color} />
          <path d="M2 -1.2 Q3.8 -2.8 5.6 -1.2" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
        </>
      ) : mood === 'focus' ? (
        <>
          <line x1="-5.6" y1="-3" x2="-2.2" y2="-1.8" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
          <line x1="5.6" y1="-3" x2="2.2" y2="-1.8" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="-3.6" cy="-0.8" r="1.4" fill={color} />
          <circle cx="3.6" cy="-0.8" r="1.4" fill={color} />
        </>
      ) : (
        <>
          <circle cx="-3.8" cy="-1.2" r="1.45" fill={color} />
          <circle cx="3.8" cy="-1.2" r="1.45" fill={color} />
          <circle cx="-3.3" cy="-1.7" r="0.5" fill="#fffdf8" />
          <circle cx="4.3" cy="-1.7" r="0.5" fill="#fffdf8" />
        </>
      )}
    </g>
    {mood === 'wow' ? (
      <circle cx="0" cy="2.6" r="1.8" fill={color} />
    ) : mood === 'grin' ? (
      <path d="M-3.6 1.8 Q0 5.4 3.6 1.8 Z" fill={color} />
    ) : mood === 'sweat' ? (
      <>
        <path d="M-3 3 Q0 1.4 3 3" fill="none" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M7.5 -4.5 Q9.2 -2 7.5 -0.8 Q5.8 -2 7.5 -4.5 Z" fill="#68d2ff" stroke={color} strokeWidth="0.7" />
      </>
    ) : (
      <path d="M-3 2 Q0 4.4 3 2" fill="none" stroke={color} strokeWidth="1.35" strokeLinecap="round" />
    )}
  </g>
);

/** Crisp 4-point cartoon twinkle star. */
export const TwinkleStar: React.FC<{
  cx: number;
  cy: number;
  r?: number;
  fill: string;
  stroke?: string;
  className?: string;
}> = ({ cx, cy, r = 4.5, fill, stroke, className }) => {
  const inner = r * 0.34;
  const pts = [
    `${cx},${cy - r}`,
    `${cx + inner},${cy - inner}`,
    `${cx + r},${cy}`,
    `${cx + inner},${cy + inner}`,
    `${cx},${cy + r}`,
    `${cx - inner},${cy + inner}`,
    `${cx - r},${cy}`,
    `${cx - inner},${cy - inner}`,
  ].join(' ');
  return (
    <polygon
      points={pts}
      fill={fill}
      stroke={stroke}
      strokeWidth={stroke ? 1 : 0}
      strokeLinejoin="round"
      className={className}
    />
  );
};

/** Cartoon lightning zap bolt. */
export const LightningBolt: React.FC<{
  x: number;
  y: number;
  scale?: number;
  fill?: string;
  stroke?: string;
  className?: string;
}> = ({ x, y, scale = 1, fill = NIGHT_AMBER, stroke, className }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <g className={className}>
      <polygon
        points="3,-8 -4,1 1,1 -3,8 5,-1 0,-1"
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke ? 1.1 : 0}
        strokeLinejoin="round"
      />
    </g>
  </g>
);

/** Expressive comic-book starburst pop badge ("DING!", "AHA!", "POP!"). */
export const ComicPop: React.FC<{
  x: number;
  y: number;
  text: string;
  fill?: string;
  textColor?: string;
  dark?: boolean;
  delay?: boolean;
  rotate?: number;
}> = ({
  x,
  y,
  text,
  fill,
  textColor,
  dark = false,
  delay = false,
  rotate = -8,
}) => {
  const w = Math.max(28, text.length * 6.2 + 12);
  const bg = fill ?? (dark ? NIGHT_PANEL : DAY_SUN);
  const fg = textColor ?? (dark ? NIGHT_CYAN : DAY_INK);
  const stroke = dark ? NIGHT_CYAN : DAY_INK;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <g className={delay ? 'pc-pop-tag-delay' : 'pc-pop-tag'}>
        {!dark && (
          <rect
            x={-w / 2 + 2}
            y={-8 + 2}
            width={w}
            height="16"
            rx="8"
            fill={DAY_INK}
          />
        )}
        <rect
          x={-w / 2}
          y={-8}
          width={w}
          height="16"
          rx={dark ? 4 : 8}
          fill={bg}
          stroke={stroke}
          strokeWidth={dark ? 1.3 : 1.7}
        />
        <text
          x="0"
          y="0.6"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="7.4"
          fontWeight="900"
          fontFamily="JetBrains Mono, monospace"
          fill={fg}
          letterSpacing="0.04em"
        >
          {text}
        </text>
      </g>
    </g>
  );
};

/** Ambient puffy cartoon clouds + warm sun rays for Light / Sunday Comic mode. */
export const DaySkyBackdrop: React.FC<{ sunSide?: 'left' | 'right' | 'none'; tint?: string }> = ({
  sunSide = 'left',
  tint = '#ffeab0',
}) => (
  <g opacity="0.9">
    {/* Soft hill ribbon along bottom */}
    <path
      d="M0 100 Q60 88 120 96 T240 94 L240 116 L0 116 Z"
      fill={tint}
      opacity="0.35"
    />
    {sunSide !== 'none' && (
      <g transform={`translate(${sunSide === 'left' ? 22 : 218} 20)`}>
        <g className="pc-sun-rays" opacity="0.65">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => (
            <line
              key={ang}
              x1="0"
              y1="-11"
              x2="0"
              y2="-14.5"
              stroke="#e6a832"
              strokeWidth="1.8"
              strokeLinecap="round"
              transform={`rotate(${ang})`}
            />
          ))}
        </g>
        <circle cx="0" cy="0" r="8" fill="#ffe066" stroke="#c98916" strokeWidth="1.3" />
      </g>
    )}
    {/* Drifting puffy paper clouds */}
    <g className="pc-cloud-a" opacity="0.78">
      <path
        d="M174 26 Q174 19 182 19 Q185 13 193 15 Q200 13 203 19 Q210 19 210 26 Z"
        fill="#fffdf8"
        stroke="#c9bfac"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </g>
    <g className="pc-cloud-b" opacity="0.7">
      <path
        d="M28 36 Q28 31 34 31 Q37 26 43 28 Q48 27 50 31 Q56 31 56 36 Z"
        fill="#fffdf8"
        stroke="#c9bfac"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </g>
  </g>
);

/** Ambient crescent moon + twinkling neon chalk stars for Dark / Blueprint mode. */
export const NightSkyBackdrop: React.FC<{ moonSide?: 'left' | 'right' | 'none'; accent?: string }> = ({
  moonSide = 'right',
  accent = NIGHT_CYAN,
}) => (
  <g>
    {/* Faint glowing blueprint horizon arc */}
    <path
      d="M0 98 Q120 86 240 98"
      fill="none"
      stroke={accent}
      strokeWidth="0.9"
      strokeDasharray="3 5"
      opacity="0.24"
    />
    {moonSide !== 'none' && (
      <g transform={`translate(${moonSide === 'right' ? 216 : 24} 22)`} opacity="0.85">
        <circle cx="0" cy="0" r="8.5" fill={NIGHT_AMBER} opacity="0.16" className="pc-glow-pulse" />
        <path
          d="M2 -7.2 A7.5 7.5 0 1 0 6.8 4.4 A5.8 5.8 0 1 1 2 -7.2 Z"
          fill={NIGHT_AMBER}
          stroke={NIGHT_WHITE}
          strokeWidth="0.7"
        />
      </g>
    )}
    <TwinkleStar cx={28} cy={22} r={3.6} fill={accent} className="pc-star-1" />
    <TwinkleStar cx={54} cy={14} r={2.4} fill={NIGHT_WHITE} className="pc-star-2" />
    <TwinkleStar cx={188} cy={18} r={3.2} fill={NIGHT_MINT} className="pc-star-3" />
    <TwinkleStar cx={206} cy={46} r={2.4} fill={NIGHT_AMBER} className="pc-star-4" />
    <TwinkleStar cx={20} cy={62} r={2.2} fill={NIGHT_VIOLET} className="pc-star-2" />
    <circle cx={158} cy={13} r={1.2} fill={accent} opacity="0.55" className="pc-star-1" />
    <circle cx={82} cy={15} r={1.1} fill={NIGHT_WHITE} opacity="0.45" className="pc-star-3" />
  </g>
);

/** Soft smoke/cloud puff trio rising playfully. */
export const PuffCluster: React.FC<{ x: number; y: number; fill?: string; stroke?: string }> = ({
  x,
  y,
  fill = '#fffdf8',
  stroke = DAY_INK,
}) => (
  <g transform={`translate(${x} ${y})`} pointerEvents="none">
    <circle cx="0" cy="0" r="4.5" fill={fill} stroke={stroke} strokeWidth="1.2" className="pc-puff-1" />
    <circle cx="-4" cy="-2" r="3.6" fill={fill} stroke={stroke} strokeWidth="1.1" className="pc-puff-2" />
    <circle cx="4" cy="-1" r="3.2" fill={fill} stroke={stroke} strokeWidth="1.1" className="pc-puff-3" />
  </g>
);

/** Cute 3D-extruded comic box for Light mode. */
export const ComicBlock: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  label?: string | number;
  stroke?: string;
  textColor?: string;
  rx?: number;
  fontSize?: number;
}> = ({
  x,
  y,
  w,
  h,
  fill,
  label,
  stroke = DAY_INK,
  textColor = DAY_INK,
  rx = 6,
  fontSize = 9.5,
}) => (
  <g>
    <rect x={x + 2} y={y + 2.5} width={w} height={h} rx={rx} fill={stroke} />
    <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth="1.8" />
    <rect x={x + 3} y={y + 2.5} width={Math.max(4, w - 6)} height="3" rx="1.5" fill="#ffffff" opacity="0.45" />
    {label !== undefined && (
      <text
        x={x + w / 2}
        y={y + h / 2 + 0.5}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={fontSize}
        fontWeight="800"
        fontFamily="JetBrains Mono, monospace"
        fill={textColor}
      >
        {label}
      </text>
    )}
  </g>
);

/** Crisp neon wireframe block for Dark / Blueprint mode. */
export const NeonBlock: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  label?: string | number;
  fillOpacity?: number;
  rx?: number;
  fontSize?: number;
}> = ({
  x,
  y,
  w,
  h,
  color,
  label,
  fillOpacity = 0.18,
  rx = 5,
  fontSize = 9.5,
}) => (
  <g>
    <rect
      x={x - 1}
      y={y - 1}
      width={w + 2}
      height={h + 2}
      rx={rx + 1}
      fill="none"
      stroke={color}
      strokeWidth="0.9"
      opacity="0.35"
    />
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={rx}
      fill={color}
      fillOpacity={fillOpacity}
      stroke={color}
      strokeWidth="1.6"
    />
    {label !== undefined && (
      <text
        x={x + w / 2}
        y={y + h / 2 + 0.5}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={fontSize}
        fontWeight="800"
        fontFamily="JetBrains Mono, monospace"
        fill={NIGHT_WHITE}
      >
        {label}
      </text>
    )}
  </g>
);
