import { motion } from "framer-motion";
import { MAP_W, MAP_H, COUNTRIES, CAPITALS } from "@/data/westAfricaMap";

export const ISO = ["MRT", "NER", "SEN", "MLI", "BFA", "GIN"];

export const WestAfricaMap = ({ activeIso, onSelect }) => (
  <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="h-full w-full" data-testid="west-africa-map" role="img" aria-label="West Africa">
    <defs>
      <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="0.9" fill="rgba(255,255,255,0.07)" />
      </pattern>
      <linearGradient id="scan" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor="rgba(225,29,42,0)" />
        <stop offset="100%" stopColor="rgba(225,29,42,0.22)" />
      </linearGradient>
    </defs>
    <rect width={MAP_W} height={MAP_H} fill="url(#dots)" />
    {COUNTRIES.filter((c) => !c.op).map((c) => (
      <path key={c.id} d={c.d} fill="#101318" stroke="rgba(255,255,255,0.14)" strokeWidth="0.8" />
    ))}
    {COUNTRIES.filter((c) => c.op).map((c, i) => {
      const on = c.id === activeIso;
      return (
        <motion.path key={c.id} d={c.d} data-testid={`map-country-${c.id.toLowerCase()}`}
          onMouseEnter={() => onSelect(c.id)} onClick={() => onSelect(c.id)}
          initial={{ pathLength: 0, fillOpacity: 0 }}
          whileInView={{ pathLength: 1, fillOpacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ pathLength: { duration: 1.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }, fillOpacity: { duration: 0.8, delay: 1 + i * 0.15 } }}
          className="cursor-pointer"
          style={{ fill: on ? "rgba(225,29,42,0.42)" : "rgba(225,29,42,0.12)", transition: "fill .5s ease" }}
          stroke={on ? "#ff4d57" : "rgba(225,29,42,0.75)"} strokeWidth={on ? 1.6 : 1} />
      );
    })}
    {ISO.map((iso, i) => {
      const [x, y] = CAPITALS[iso];
      const on = iso === activeIso;
      return (
        <g key={iso} className="pointer-events-none">
          <circle cx={x} cy={y} r="4" fill="none" stroke="#e11d2a" strokeWidth="1.2" className="map-pulse" style={{ animationDelay: `${i * 0.35}s` }} />
          <circle cx={x} cy={y} r="4" fill="none" stroke="#e11d2a" strokeWidth="1" className="map-pulse" style={{ animationDelay: `${i * 0.35 + 1.2}s` }} />
          <circle cx={x} cy={y} r={on ? 5 : 3.4} fill={on ? "#fff" : "#e11d2a"} style={{ transition: "r .4s ease, fill .4s ease" }} />
        </g>
      );
    })}
    <rect className="map-scan" x="0" y="-80" width={MAP_W} height="80" fill="url(#scan)" />
  </svg>
);
