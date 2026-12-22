export function BrandMark({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
    <path d="M5 6h23l16 18-16 18H5v-7h20l10-11-10-11H5z" />
    <path d="M5 20h19l4 4-4 4H5z" />
  </svg>;
}
export function EngineeringDrawing() {
  const lines = Array.from({length: 9}, (_, i) => i);
  const cube = (x: number, y: number, s: number, key: string, accent = false) => {
    const h = s * .5;
    return <g key={key} stroke={accent ? '#D1B779' : '#91B9A7'} strokeWidth="1.2" fill="none">
      <path d={`M${x} ${y} l${s} ${-h} l${s} ${h} l${-s} ${h} Z`} fill="#254a3e" />
      <path d={`M${x} ${y} v${s} l${s} ${h} v${-s} Z`} fill="#1b3d32" />
      <path d={`M${x+s} ${y+h} l${s} ${-h} v${s} l${-s} ${h} Z`} fill="#204638" />
      {Array.from({length: 3}, (_, i) => {
        const t = (i+1)/4;
        return <g key={i} opacity=".65">
          <path d={`M${x+s*t} ${y+h*t} l${s} ${-h}`} />
          <path d={`M${x+s*t} ${y-h*t} l${s} ${h}`} />
          <path d={`M${x} ${y+s*t} l${s} ${h}`} />
          <path d={`M${x+s} ${y+h+s*t} l${s} ${-h}`} />
          <path d={`M${x+s*t} ${y+h*t} v${s}`} />
          <path d={`M${x+s+s*t} ${y+h-h*t} v${s}`} />
        </g>;
      })}
    </g>;
  };
  return <svg className="engineering-drawing" viewBox="0 0 560 460" role="img" aria-label="Isometric engineering structure drawing">
    <defs><pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#a9c7b7" opacity=".24" /></pattern></defs>
    <rect width="560" height="460" fill="url(#dots)" />
    <g stroke="#86a795" strokeWidth=".7" opacity=".35">
      {lines.map(i => <path key={i} d={`M${-180+i*35} 310 l330 165 M${35+i*35} 475 l330 -165`} />)}
      <path d="M24 318h510 M278 16v410 M56 74h440 M56 74v324 M496 74v324" strokeDasharray="4 7" />
    </g>
    <g opacity=".98">
      {cube(82, 276, 86, 'base1')}
      {cube(168, 233, 86, 'base2')}
      {cube(254, 276, 86, 'base3')}
      {cube(340, 233, 86, 'base4')}
      {cube(168, 147, 86, 'middle')}
      {cube(254, 190, 86, 'upper', true)}
      {cube(168, 61, 86, 'top', true)}
    </g>
    <g stroke="#D1B779" strokeWidth="1" fill="none" opacity=".85">
      <path d="M55 274v88 m-5-88h10 m-10 88h10 M427 209l70-35h32 M302 52l35-18h56" />
      <circle cx="302" cy="52" r="3" fill="#D1B779" />
      <circle cx="427" cy="209" r="3" fill="#D1B779" />
    </g>
    <g stroke="#a6c1b0" opacity=".6"><path d="M14 18h14 M21 11v14 M532 434h14 M539 427v14" /></g>
  </svg>;
}
