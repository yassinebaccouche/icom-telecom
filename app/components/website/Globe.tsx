export default function Globe() {
  return (
    <div className="network-globe" aria-hidden="true">
      <div className="globe-halo" />
      <svg viewBox="0 0 600 600" fill="none">
        <defs>
          <radialGradient id="globe-fill"><stop stopColor="#4c1115" /><stop offset="1" stopColor="#08090c" /></radialGradient>
          <clipPath id="globe-clip"><circle cx="300" cy="300" r="220" /></clipPath>
          <linearGradient id="arc"><stop stopColor="#d52027" stopOpacity="0" /><stop offset=".5" stopColor="#e03138" /><stop offset="1" stopColor="#d52027" stopOpacity=".1" /></linearGradient>
        </defs>
        <circle cx="300" cy="300" r="220" fill="url(#globe-fill)" stroke="#7c252b" />
        <g clipPath="url(#globe-clip)" stroke="#78343a" strokeWidth=".7" opacity=".65">
          {[45, 90, 140, 185].map((r) => <ellipse key={r} cx="300" cy="300" rx={r} ry="220" />)}
          {[-150, -90, 0, 90, 150].map((y, i) => <ellipse key={y} cx="300" cy={300 + y} rx={Math.sqrt(220 ** 2 - y ** 2)} ry={20 + i * 3} />)}
          <path d="M80 300h440M300 80v440" />
          {Array.from({ length: 220 }, (_, i) => { const a = i * 2.39996; const r = Math.sqrt(i / 220) * 215; return <circle key={i} cx={Number((300 + Math.cos(a) * r).toFixed(3))} cy={Number((300 + Math.sin(a) * r).toFixed(3))} r={i % 7 === 0 ? 2 : 1} fill={i % 7 === 0 ? "#f04a52" : "#8a343b"} stroke="none" />; })}
        </g>
        <g stroke="url(#arc)" strokeWidth="1.5"><path d="M157 348Q230 40 430 225M157 348Q390 100 430 225M200 181Q490 240 360 453M200 181Q90 340 360 453M157 348Q330 260 360 453" /></g>
        {[[157,348],[430,225],[200,181],[360,453],[300,292]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="10" stroke="#d52027" opacity=".25"/><circle cx={x} cy={y} r="3" fill="#f36a71"/></g>)}
        <circle cx="300" cy="300" r="245" stroke="#6a2d32" strokeDasharray="1 10" opacity=".6" /><path d="M300 42v18m0 480v18M42 300h18m480 0h18" stroke="#d52027" />
      </svg>
      <span className="globe-tag globe-tag-one"><i /> LES PERSONNES</span><span className="globe-tag globe-tag-two"><i /> LES LIEUX</span><span className="globe-tag globe-tag-three"><i /> LES POSSIBILITÉS</span>
    </div>
  );
}
