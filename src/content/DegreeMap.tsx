import type { PortfolioUI } from "../portfolio";
import { LockKeyhole } from "lucide-react";

// The map uses a single coordinate system for the scenery, sprite and controls.
const stops = [[29, 144], [80, 127], [132, 139], [183, 113], [235, 123], [285, 96], [336, 107], [390, 82]] as const;
const path = stops.map(([x, y]) => `${x},${y}`).join(" ");
const at = ([x, y]: readonly [number, number]) => ({ left: `${x / 420 * 100}%`, top: `${y / 194 * 100}%` });

function Rover() {
  return (
    <svg viewBox="0 0 32 35" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#22152f" d="M15 1h4v8h6v3h3v12h-3v3h-2v6h-7v-4h-2v4H7v-7H4V12h3V9h8z" />
      <path fill="#fa9ec2" d="M15 0h4v2h2v3h-2v2h-4V5h-2V2h2z"/>
      <path fill="#dbc5ff" d="M8 10h15v3h3v9h-3v3H8v-3H6v-9h2z"/>
      <path fill="#7462a4" d="M8 22h15v4H8zM9 26h5v5H9zM18 26h5v5h-5z"/>
      <path fill="#342d51" d="M9 13h14v8H9z"/>
      <path fill="#a0f2df" d="M11 15h3v3h-3zM18 15h3v3h-3z"/>
      <path fill="#f4dcff" d="M5 16h2v5H5zM25 16h2v5h-2zM7 30h7v2H7zM18 30h7v2h-7z"/>
    </svg>
  );
}

export function DegreeMap({ ui, current, selected, visit, locked, unlockDate }: {
  ui: PortfolioUI; current: number; selected: number; visit: (step: number) => void;
  locked: { island: number; count: number } | null; unlockDate: string;
}) {
  return (
    <div className="degree-map" role="group" aria-label={ui.t("Mapa dos oito semestres", "Eight-semester map")}>
      <svg className="degree-scenery" viewBox="0 0 420 194" aria-hidden="true">
        <defs>
          <linearGradient id="degree-sky" x2="0" y2="1" gradientUnits="objectBoundingBox">
            <stop stopColor="#18152e"/><stop offset=".63" stopColor="#46325e"/><stop offset="1" stopColor="#9b5981"/>
          </linearGradient>
          <pattern id="degree-stripes" patternUnits="userSpaceOnUse" width="4" height="4"><path d="M0 1h4" stroke="#271e43" strokeWidth=".8"/></pattern>
        </defs>
        <rect width="420" height="194" fill="url(#degree-sky)"/>
        <circle cx="313" cy="46" r="25" fill="#eeadad"/>
        <circle cx="313" cy="46" r="25" fill="url(#degree-stripes)"/>
        <g fill="#eacfef" className="map-stars">{[[17,31],[48,57],[77,21],[114,35],[143,17],[185,49],[212,22],[243,41],[271,16],[365,35],[403,16]].map(([x,y]) =>
          <path key={x} transform={`translate(${x} ${y})`} d="M0 -2h1v2h2v1H1v2H0V1h-2V0h2z"/>)}</g>
        <path d="M0 119 45 81 66 98 108 62 156 102 194 76 225 94 267 62 312 104 366 61 420 96v98H0z" fill="#5b416c"/>
        <path d="m0 135 57-32 38 12 56-32 39 25 28-12 40 19 63-39 50 34 49-29v113H0z" fill="#463552"/>
        <path d="m0 159 71-27 56 21 50-29 43 19 48-27 51 15 47-22 54 19v66H0z" fill="#332941"/>
        <polyline points={path} fill="none" stroke="#d6c0eb" strokeWidth="1.5" strokeDasharray="2 4"/>
        {stops.map(([x,y], i) => <g key={x} transform={`translate(${x} ${y})`}>
          <path d="m-19 2 17-6 21 4-17 7z" fill={i <= current ? "#98d6c6" : "#a18db2"}/>
          <path d="m-19 2 21 5v14l-5 5-5-7-7-3z" fill="#52405f"/>
          <path d="m2 7 17-7-4 14-6 2-7 10z" fill="#29213e"/>
          <path d="m-18 3 20 5 17-7" stroke={i <= current ? "#b2f6df" : "#c1a8d5"} fill="none" strokeWidth="2"/>
        </g>)}
        <path d="M400 78V47" stroke="#ebd4ed" strokeWidth="2"/>
        <path d="M401 47h13l-4 4 4 4h-13z" fill="#ffadbc"/>
      </svg>
      <div className="degree-rover" style={at(stops[selected])} aria-hidden="true">
        <span key={selected}><i key={locked?.count ?? 0} className={locked ? "rover-denied" : undefined}><Rover /></i></span>
      </div>
      {stops.map((point, i) => <button key={i} className="map-stop" style={at(point)}
        type="button" data-locked={i > current || undefined}
        aria-label={i > current
          ? ui.t(`Checkpoint ${i + 1} bloqueado. Ver quando libera`, `Checkpoint ${i + 1} locked. Check unlock date`)
          : ui.t(`Explorar semestre ${i + 1}`, `Explore semester ${i + 1}`)}
        aria-pressed={selected === i} aria-controls="semester-detail" onClick={() => visit(i)}>
        <span>{i > current && <LockKeyhole size={10} aria-hidden="true" />}{i + 1}</span>
      </button>)}
      <div role="status" aria-live="polite" aria-atomic="true" className="map-radio">
        {locked && <div key={locked.count} className="map-transmission">
          <LockKeyhole size={15} aria-hidden="true" />
          <div><strong>{ui.t("Ainda não, viajante!", "Not yet, traveler!")}</strong>
            <small>{ui.t(`Ilha ${locked.island + 1} libera em ${unlockDate}.`, `Island ${locked.island + 1} unlocks in ${unlockDate}.`)}</small>
          </div>
        </div>}
      </div>
    </div>
  );
}
