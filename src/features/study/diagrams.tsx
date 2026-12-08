import { useId, useMemo, useState, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";

/**
 * Animated drawings for study notes, referenced from note content as
 * { kind: "diagram", name, caption }. Each one draws itself step by step —
 * the way she would sketch it on paper — and can be replayed.
 *
 * Plain SVG with SMIL (<animate>), which works in iPad Safari and Chrome with
 * no library. Re-mounting the <svg> (via `key`) restarts its timeline. With
 * "reduce motion" on, the final picture is drawn with no animation.
 *
 * Colors come from the app's theme variables, so dark mode just works.
 */

const C = {
  text: "var(--text)",
  muted: "var(--text-muted)",
  brand: "var(--brand)",
  soft: "var(--brand-soft)",
  danger: "var(--danger)",
  success: "var(--success)",
  warn: "var(--warning)",
  surface: "var(--surface-2)",
  line: "var(--border-strong)",
};

type Anim = { m: boolean };

/** Fades its children in at `at` seconds. */
function Fade({ m, at, dur = 0.5, children }: Anim & { at: number; dur?: number; children: ReactNode }) {
  return (
    <g opacity={m ? 0 : 1}>
      {m && <animate attributeName="opacity" from="0" to="1" begin={`${at}s`} dur={`${dur}s`} fill="freeze" />}
      {children}
    </g>
  );
}

/** A straight line that draws itself from (x1,y1) to (x2,y2). */
function DrawLine({
  m, at, dur = 0.6, x1, y1, x2, y2, color = C.text, width = 2.5, marker,
}: Anim & { at: number; dur?: number; x1: number; y1: number; x2: number; y2: number; color?: string; width?: number; marker?: string }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const line = (
    <line
      x1={x1} y1={y1} x2={x2} y2={y2}
      style={{ stroke: color }}
      strokeWidth={width}
      strokeLinecap="round"
      strokeDasharray={len}
      strokeDashoffset={m ? len : 0}
      markerEnd={marker ? `url(#${marker})` : undefined}
    >
      {m && <animate attributeName="stroke-dashoffset" from={len} to="0" begin={`${at}s`} dur={`${dur}s`} fill="freeze" />}
    </line>
  );
  // An arrowhead marker ignores the dash animation, so hide it until the line starts drawing.
  return marker ? <Fade m={m} at={at} dur={0.05}>{line}</Fade> : line;
}

function Atom({ x, y, label, r = 13, tone = "brand" }: { x: number; y: number; label: string; r?: number; tone?: "brand" | "muted" }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} style={{ fill: tone === "brand" ? C.soft : C.surface, stroke: tone === "brand" ? C.brand : C.line }} strokeWidth={1.5} />
      <text x={x} y={y + 4} textAnchor="middle" fontSize={r > 10 ? 12 : 9} fontWeight={600} style={{ fill: C.text }}>
        {label}
      </text>
    </g>
  );
}

function Label({ x, y, children, anchor = "middle", size = 11, color = C.muted, weight = 400 }: {
  x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end"; size?: number; color?: string; weight?: number;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} style={{ fill: color }}>
      {children}
    </text>
  );
}

/** Arrowhead marker, colored per instance. */
function Arrowhead({ id, color }: { id: string; color: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" style={{ fill: color }} />
    </marker>
  );
}

/* ------------------------------------------------------------------ 1 */
/** How to draw a tetrahedral molecule (CH₄): line, line, wedge, dashes. */
function DrawTetrahedral({ m }: Anim) {
  return (
    <>
      <Atom x={150} y={92} label="C" />
      {/* 1: in the page, up */}
      <DrawLine m={m} at={0.5} x1={150} y1={79} x2={150} y2={36} />
      <Fade m={m} at={1.0}><Atom x={150} y={26} label="H" r={9} tone="muted" /></Fade>
      {/* 2: in the page, lower left */}
      <DrawLine m={m} at={1.3} x1={139} y1={99} x2={96} y2={127} />
      <Fade m={m} at={1.8}><Atom x={87} y={133} label="H" r={9} tone="muted" /></Fade>
      {/* 3: wedge, toward you */}
      <Fade m={m} at={2.3} dur={0.6}>
        <polygon points="158,101 207,134 199,144" style={{ fill: C.text }} />
        <Atom x={211} y={145} label="H" r={9} tone="muted" />
      </Fade>
      {/* 4: dashes, away from you */}
      <Fade m={m} at={3.2} dur={0.6}>
        <line x1={163} y1={89} x2={210} y2={100} style={{ stroke: C.text }} strokeWidth={3} strokeDasharray="2 3" />
        <Atom x={221} y={102} label="H" r={9} tone="muted" />
      </Fade>
      <Fade m={m} at={4.0}>
        <Label x={300} y={30} anchor="end" color={C.brand} weight={600}>all angles 109.5°</Label>
      </Fade>
      {/* legend, appearing with each step */}
      <Fade m={m} at={0.5}>
        <line x1={14} y1={176} x2={34} y2={176} style={{ stroke: C.text }} strokeWidth={2.5} />
        <Label x={40} y={180} anchor="start">line = in the page</Label>
      </Fade>
      <Fade m={m} at={2.3}>
        <polygon points="160,171 182,176 160,181" style={{ fill: C.text }} />
        <Label x={188} y={180} anchor="start">wedge = toward you</Label>
      </Fade>
      <Fade m={m} at={3.2}>
        <line x1={14} y1={198} x2={34} y2={198} style={{ stroke: C.text }} strokeWidth={3} strokeDasharray="2 3" />
        <Label x={40} y={202} anchor="start">dashes = away from you</Label>
      </Fade>
    </>
  );
}

/* ------------------------------------------------------------------ 2 */
/** Lone pairs push the bonds together: 109.5° → 107° → 104.5°. */
function LonePairSqueeze({ m }: Anim) {
  // Visual half-angles are slightly exaggerated so the squeeze is visible.
  const panels = [
    { x: 55, atom: "C", start: 54.75, end: 54.75, pairs: [] as number[], label: "CH₄ · 109.5°", sub: "0 lone pairs", at: 0 },
    { x: 160, atom: "N", start: 54.75, end: 46, pairs: [0], label: "NH₃ · 107°", sub: "1 lone pair", at: 0.8 },
    { x: 265, atom: "O", start: 54.75, end: 38, pairs: [-32, 32], label: "H₂O · 104.5°", sub: "2 lone pairs", at: 2.4 },
  ];
  const bond = (rot: number, end: number, at: number) => (
    <g transform={`rotate(${m ? rot : end})`}>
      {m && rot !== end && (
        <animateTransform attributeName="transform" type="rotate" from={`${rot}`} to={`${end}`} begin={`${at + 0.4}s`} dur="1s" fill="freeze" />
      )}
      <line x1={0} y1={12} x2={0} y2={40} style={{ stroke: C.text }} strokeWidth={2.5} strokeLinecap="round" />
      <circle cx={0} cy={47} r={7} style={{ fill: C.surface, stroke: C.line }} strokeWidth={1.5} />
    </g>
  );
  return (
    <>
      {panels.map((p) => (
        <g key={p.atom} transform={`translate(${p.x},62)`}>
          {p.pairs.map((a) => (
            <Fade key={a} m={m} at={p.at}>
              <g transform={`rotate(${a})`}>
                <ellipse cx={0} cy={-27} rx={9} ry={15} style={{ fill: C.soft, stroke: C.brand }} strokeWidth={1.5} />
                <circle cx={-3} cy={-29} r={2} style={{ fill: C.brand }} />
                <circle cx={3} cy={-29} r={2} style={{ fill: C.brand }} />
              </g>
            </Fade>
          ))}
          {bond(p.start, p.end, p.at)}
          {bond(-p.start, -p.end, p.at)}
          <Atom x={0} y={0} label={p.atom} />
          <Label x={0} y={88} color={C.text} weight={600}>{p.label}</Label>
          <Label x={0} y={103}>{p.sub}</Label>
        </g>
      ))}
      <Fade m={m} at={3.8}>
        <Label x={160} y={190} color={C.brand} weight={600}>each lone pair pushes the bonds closer</Label>
      </Fade>
    </>
  );
}

/* ------------------------------------------------------------------ 3 */
/** Tug-of-war: CO₂ pulls cancel; H₂O pulls add up. */
function PolarityTugOfWar({ m, uid }: Anim & { uid: string }) {
  const red = `${uid}-r`;
  const blue = `${uid}-b`;
  return (
    <>
      <defs>
        <Arrowhead id={red} color={C.danger} />
        <Arrowhead id={blue} color={C.brand} />
      </defs>
      {/* CO2 */}
      <Label x={80} y={22} color={C.text} weight={600}>CO₂ — straight</Label>
      <line x1={42} y1={80} x2={118} y2={80} style={{ stroke: C.text }} strokeWidth={2.5} />
      <Atom x={30} y={80} label="O" />
      <Atom x={80} y={80} label="C" tone="muted" />
      <Atom x={130} y={80} label="O" />
      <DrawLine m={m} at={0.6} x1={74} y1={52} x2={36} y2={52} color={C.danger} width={2.5} marker={red} />
      <DrawLine m={m} at={0.6} x1={86} y1={52} x2={124} y2={52} color={C.danger} width={2.5} marker={red} />
      <Fade m={m} at={1.5}>
        <Label x={80} y={122} color={C.text} weight={600}>equal and opposite</Label>
        <Label x={80} y={140} color={C.success} weight={600}>cancel → NON-polar</Label>
      </Fade>
      {/* H2O */}
      <Label x={240} y={22} color={C.text} weight={600}>H₂O — bent</Label>
      <line x1={240} y1={60} x2={205} y2={108} style={{ stroke: C.text }} strokeWidth={2.5} />
      <line x1={240} y1={60} x2={275} y2={108} style={{ stroke: C.text }} strokeWidth={2.5} />
      <Atom x={240} y={58} label="O" />
      <Atom x={203} y={112} label="H" r={10} tone="muted" />
      <Atom x={277} y={112} label="H" r={10} tone="muted" />
      <DrawLine m={m} at={2.2} x1={191} y1={98} x2={216} y2={64} color={C.danger} width={2.5} marker={red} />
      <DrawLine m={m} at={2.2} x1={289} y1={98} x2={264} y2={64} color={C.danger} width={2.5} marker={red} />
      <DrawLine m={m} at={3.1} x1={240} y1={162} x2={240} y2={128} color={C.brand} width={3.5} marker={blue} />
      <Fade m={m} at={3.4}>
        <Label x={240} y={180} color={C.danger} weight={600}>pulls add up → POLAR</Label>
      </Fade>
      <Fade m={m} at={0.6}>
        <Label x={160} y={198} size={10}>arrows point to the atom that pulls electrons harder</Label>
      </Fade>
    </>
  );
}

/* ------------------------------------------------------------------ 4 */
/** σ (head-on) vs π (side-by-side) overlap of p orbitals. */
function SigmaPi({ m }: Anim) {
  const lobeH = (cx: number, cy: number) => (
    <>
      <ellipse cx={cx - 17} cy={cy} rx={17} ry={10} style={{ fill: C.soft, stroke: C.brand }} strokeWidth={1.5} />
      <ellipse cx={cx + 17} cy={cy} rx={17} ry={10} style={{ fill: C.soft, stroke: C.brand }} strokeWidth={1.5} />
      <circle cx={cx} cy={cy} r={3} style={{ fill: C.text }} />
    </>
  );
  const lobeV = (cx: number, cy: number) => (
    <>
      <ellipse cx={cx} cy={cy - 19} rx={10} ry={18} style={{ fill: C.soft, stroke: C.brand }} strokeWidth={1.5} />
      <ellipse cx={cx} cy={cy + 19} rx={10} ry={18} style={{ fill: C.soft, stroke: C.brand }} strokeWidth={1.5} />
      <circle cx={cx} cy={cy} r={3} style={{ fill: C.text }} />
    </>
  );
  const slide = (dx: number, at: number, children: ReactNode) => (
    <g transform={`translate(${m ? 0 : dx},0)`}>
      {m && <animateTransform attributeName="transform" type="translate" from="0 0" to={`${dx} 0`} begin={`${at}s`} dur="1.2s" fill="freeze" />}
      {children}
    </g>
  );
  return (
    <>
      {/* sigma */}
      <Label x={10} y={18} anchor="start" color={C.text} weight={600}>σ bond — head-on</Label>
      <line x1={10} y1={55} x2={310} y2={55} style={{ stroke: C.line }} strokeDasharray="3 4" />
      {slide(76, 0.5, lobeH(58, 55))}
      {slide(-76, 0.5, lobeH(262, 55))}
      <Fade m={m} at={1.7}>
        <ellipse cx={160} cy={55} rx={13} ry={9} style={{ fill: C.success }} opacity={0.55} />
        <Label x={160} y={88} color={C.success} weight={600}>overlap ON the axis — strong</Label>
      </Fade>
      {/* pi */}
      <Label x={10} y={112} anchor="start" color={C.text} weight={600}>π bond — side by side</Label>
      <line x1={10} y1={160} x2={310} y2={160} style={{ stroke: C.line }} strokeDasharray="3 4" />
      {slide(52, 2.4, lobeV(93, 160))}
      {slide(-52, 2.4, lobeV(227, 160))}
      <Fade m={m} at={3.6}>
        <ellipse cx={160} cy={141} rx={7} ry={13} style={{ fill: C.success }} opacity={0.55} />
        <ellipse cx={160} cy={179} rx={7} ry={13} style={{ fill: C.success }} opacity={0.55} />
        <Label x={160} y={214} color={C.success} weight={600}>overlap ABOVE and BELOW — weaker</Label>
      </Fade>
    </>
  );
}

/* ------------------------------------------------------------------ 5 */
/** Carbon's box diagram: ground → promote → four sp³ hybrids. */
function Sp3Boxes({ m }: Anim) {
  const box = (x: number, y: number, e: string, key: string) => (
    <g key={key}>
      <rect x={x} y={y} width={26} height={26} rx={3} style={{ fill: C.surface, stroke: C.line }} strokeWidth={1.5} />
      <text x={x + 13} y={y + 18} textAnchor="middle" fontSize={14} fontWeight={700} style={{ fill: C.brand }}>{e}</text>
    </g>
  );
  const row = (y: number, s: string, p: string[], sShift = 0) => (
    <>
      <g transform={`translate(${sShift},0)`}>{box(130, y, s, "s")}</g>
      {p.map((e, i) => box(176 + i * 30, y, e, `p${i}`))}
      <Label x={143} y={y + 40} size={10}>2s</Label>
      <Label x={219} y={y + 40} size={10}>2p</Label>
    </>
  );
  return (
    <>
      <Label x={8} y={30} anchor="start" color={C.text} weight={600}>1. Ground state</Label>
      <Label x={8} y={44} anchor="start" size={10}>only 2 unpaired</Label>
      {row(14, "↑↓", ["↑", "↑", ""])}

      <Fade m={m} at={1.0}>
        <Label x={8} y={98} anchor="start" color={C.text} weight={600}>2. Promote</Label>
        <Label x={8} y={112} anchor="start" size={10}>one 2s e⁻ jumps up</Label>
        {row(82, "", ["↑", "↑", ""])}
        <text x={138} y={100} textAnchor="middle" fontSize={14} fontWeight={700} style={{ fill: C.brand }}>↑</text>
      </Fade>
      {/* the jumping electron */}
      <g opacity={m ? 0 : 1} transform={`translate(${m ? 0 : 100},0)`}>
        {m && <animate attributeName="opacity" from="0" to="1" begin="1.2s" dur="0.2s" fill="freeze" />}
        {m && <animateTransform attributeName="transform" type="translate" from="0 0" to="100 0" begin="1.5s" dur="1s" fill="freeze" />}
        <text x={149} y={100} textAnchor="middle" fontSize={14} fontWeight={700} style={{ fill: C.danger }}>↑</text>
      </g>

      <Fade m={m} at={3.0}>
        <Label x={8} y={166} anchor="start" color={C.text} weight={600}>3. Mix</Label>
        <Label x={8} y={180} anchor="start" size={10}>4 identical sp³</Label>
        {["↑", "↑", "↑", "↑"].map((e, i) => box(150 + i * 30, 150, e, `h${i}`))}
        <Label x={209} y={192} size={10}>sp³ sp³ sp³ sp³</Label>
        <Label x={209} y={212} color={C.success} weight={600}>4 equal bonds → CH₄, 109.5°</Label>
      </Fade>
    </>
  );
}

/* ------------------------------------------------------------------ 6 */
/** Metal ions in a sea of moving electrons. */
function ElectronSea({ m }: Anim) {
  const ions = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) ions.push({ x: 40 + c * 48, y: 34 + r * 44 });
  const paths = [
    "M10,56 C80,40 120,80 180,58 S280,70 310,52",
    "M310,102 C240,120 200,80 140,104 S40,90 10,104",
    "M30,12 C60,60 20,110 60,150",
    "M150,10 C180,50 120,100 170,150",
    "M260,12 C230,60 290,100 250,150",
    "M10,80 C100,70 160,120 310,80",
    "M310,30 C220,50 120,20 10,40",
    "M90,150 C130,100 70,60 110,10",
  ];
  return (
    <>
      {ions.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={13} style={{ fill: C.soft, stroke: C.brand }} strokeWidth={1.5} />
          <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize={14} fontWeight={700} style={{ fill: C.brand }}>+</text>
        </g>
      ))}
      {paths.map((d, i) => (
        <circle key={d} r={3.5} style={{ fill: C.warn }} cx={m ? 0 : 20 + ((i * 41) % 280)} cy={m ? 0 : 56 + ((i * 23) % 50)}>
          {m && <animateMotion path={d} dur={`${4 + (i % 4)}s`} begin={`${-i * 0.7}s`} repeatCount="indefinite" />}
        </circle>
      ))}
      <Label x={160} y={170} color={C.text}>
        <tspan style={{ fill: C.brand }} fontWeight={700}>+</tspan> metal ions in a sea of free electrons{" "}
        <tspan style={{ fill: C.warn }} fontWeight={700}>●</tspan>
      </Label>
      <Label x={160} y={188} size={10}>free electrons carry charge and heat · layers can slide</Label>
    </>
  );
}

/* --------------------------------------------------------------- frame */

const DIAGRAMS: Record<string, { h: number; title: string; loops?: boolean; draw: (a: Anim & { uid: string }) => ReactNode }> = {
  "draw-tetrahedral": { h: 210, title: "How to draw a tetrahedral molecule", draw: (a) => <DrawTetrahedral {...a} /> },
  "lone-pair-squeeze": { h: 200, title: "Lone pairs squeeze the bond angle", draw: (a) => <LonePairSqueeze {...a} /> },
  "polarity-tug": { h: 206, title: "Polar or non-polar: a tug-of-war", draw: (a) => <PolarityTugOfWar {...a} /> },
  "sigma-pi": { h: 222, title: "σ and π bonds from overlapping orbitals", draw: (a) => <SigmaPi {...a} /> },
  "sp3-boxes": { h: 222, title: "Carbon’s sp³ hybridization, box by box", draw: (a) => <Sp3Boxes {...a} /> },
  "electron-sea": { h: 196, title: "Metallic bonding: the electron sea", loops: true, draw: (a) => <ElectronSea {...a} /> },
};

export function Diagram({ name, caption }: { name: string; caption?: string }) {
  const d = DIAGRAMS[name];
  const uid = useId().replace(/:/g, "");
  const [run, setRun] = useState(0);
  const m = useMemo(
    () => typeof window === "undefined" || !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  if (!d) return null;

  return (
    <figure className="overflow-hidden rounded-lg border border-border bg-background">
      <svg key={run} viewBox={`0 0 320 ${d.h}`} className="block w-full" role="img" aria-label={d.title}>
        {d.draw({ m, uid })}
      </svg>
      <figcaption className="flex items-center justify-between gap-3 border-t border-border px-3 py-2 text-xs text-muted-foreground">
        <span className="min-w-0">{caption ?? d.title}</span>
        {m && !d.loops && (
          <button
            type="button"
            onClick={() => setRun((r) => r + 1)}
            className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 font-medium text-brand hover:bg-brand-soft"
          >
            <RotateCcw className="size-3.5" aria-hidden />
            Replay
          </button>
        )}
      </figcaption>
    </figure>
  );
}
