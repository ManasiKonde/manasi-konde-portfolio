/** Bibliothek plate: every tall spine is a part of the app. viewBox 1200 x 600. */
const spines = [
  { x: 134, y: 78, w: 116, fill: '#5d6b77', text: 'Listings', ink: '#fff' },
  { x: 314, y: 36, w: 138, fill: '#0f3d3e', text: 'Rentals', ink: '#f5f1e8' },
  { x: 523, y: 120, w: 104, fill: '#dde2e6', text: 'Messages', ink: '#1c2126' },
  { x: 713, y: 56, w: 136, fill: '#39464f', text: 'Payments', ink: '#fff' },
  { x: 924, y: 99, w: 120, fill: '#96a3ae', text: 'Data rules', ink: '#1c2126' },
];
const fillers = [
  [20, 190, 46, '#8794a0'], [66, 160, 62, '#d6dbdf'], [256, 150, 50, '#aab5be'], [458, 190, 58, '#6f7f8d'],
  [633, 170, 34, '#8794a0'], [667, 210, 40, '#c4cbd1'], [855, 180, 62, '#6f7f8d'], [1050, 205, 40, '#4b5762'],
];

export function Bookshelf() {
  return (
    <svg viewBox="0 0 1200 600" aria-hidden="true">
      <path fill="#cdd4d9" d="M0 0h1200v600H0z" /><path fill="#dbe0e4" d="M620 0h300L560 528H190z" opacity=".6" />
      {[...fillers, ...spines.map((s) => [s.x, s.y, s.w])].map(([x, y, w]) => <path key={x} fill="#26303a" opacity=".2" d={`M${x + 16} ${y + 14}h${w}v${514 - y}h-${w}z`} />)}
      <path fill="#4b5863" d="M0 528h1200v26H0z" /><path fill="#596773" d="M0 554h1200v46H0z" />
      {fillers.map(([x, y, w, fill]) => (
        <g key={x}><path fill={fill} d={`M${x} ${y}h${w}v${528 - y}h-${w}z`} /><path fill="#fff" opacity=".16" d={`M${x} ${y}h${w * .12}v${528 - y}h-${w * .12}z`} /><path fill="#000" opacity=".22" d={`M${x + w * .8} ${y}h${w * .2}v${528 - y}h-${w * .2}z`} /></g>
      ))}
      <path fill="#a4b0ba" d="M1098 528l58-300 40 8-58 292z" /><path fill="#7f8d99" d="M1138 528l58-292 4 1v291z" />
      {spines.map(({ x, y, w, fill, text, ink }) => (
        <g key={text}>
          <path fill={fill} d={`M${x} ${y}h${w}v${528 - y}h-${w}z`} />
          <path fill="#fff" opacity=".16" d={`M${x} ${y}h${w * .12}v${528 - y}h-${w * .12}z`} /><path fill="#000" opacity=".22" d={`M${x + w * .8} ${y}h${w * .2}v${528 - y}h-${w * .2}z`} />
          <path stroke={ink} strokeWidth="2" opacity=".6" d={`M${x + 16} ${y + 34}h${w - 32}M${x + 16} ${y + 42}h${w - 32}M${x + 16} 486h${w - 32}M${x + 16} 494h${w - 32}`} />
          <text transform={`translate(${x + w / 2 + 16} 470) rotate(-90)`} fill={ink} fontFamily="Newsreader, Georgia, serif" fontSize="50">{text}</text>
        </g>
      ))}
    </svg>
  );
}
