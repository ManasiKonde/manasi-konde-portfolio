/** Tone-on-tone drawings that stand behind the screens, one idea per project:
 *  books on a shelf, the vessels of an eye, the blades of a lens. */
const BOOKS = [[0, 92, 300], [98, 60, 360], [164, 120, 270], [290, 74, 340], [370, 54, 390], [430, 104, 310], [540, 66, 350], [612, 132, 285], [750, 80, 370], [836, 58, 320], [900, 110, 345], [1016, 70, 295], [1092, 96, 380], [1194, 62, 330], [1262, 124, 300], [1392, 88, 365], [1486, 56, 320], [1548, 116, 350]];

const drawings = {
  bibliothek: (
    <svg viewBox="0 0 1664 400" preserveAspectRatio="xMidYMax slice">
      {BOOKS.map(([x, w, h]) => (
        <g key={x}><path fill="var(--coral-deep)" d={`M${x} ${400 - h}h${w}V400h-${w}z`} /><path stroke="var(--coral)" strokeWidth="4" d={`M${x} ${400 - h + 34}h${w}M${x} ${400 - h + 48}h${w}`} /></g>
      ))}
    </svg>
  ),
  retinopathy: (
    <svg viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice">
      <circle cx="400" cy="400" r="390" fill="var(--lavender-deep)" />
      <g fill="none" stroke="var(--lavender)" strokeWidth="9" strokeLinecap="round">
        <path d="M540 380C440 200 260 130 90 210M540 380C420 470 300 560 110 610M540 380C500 230 500 130 430 20M540 380C480 560 420 680 330 780M540 380C640 330 700 320 780 330M540 380C620 460 680 530 730 590" />
        <path strokeWidth="5" d="M345 175C300 240 210 290 60 330M330 545C240 510 170 500 40 440M455 620C520 680 540 720 550 760M610 340C650 260 660 200 650 110" />
      </g>
      <circle cx="540" cy="380" r="58" fill="var(--lavender)" />
    </svg>
  ),
  'photographers-hub': (
    <svg viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice">
      <circle cx="400" cy="400" r="390" fill="var(--sage-deep)" />
      <g stroke="var(--sage)" strokeWidth="9">
        {[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a} 400 400)`} d="M300 227H749" />)}
      </g>
    </svg>
  ),
};

export function Backdrop({ name }) {
  return <div className={`backdrop backdrop-${name}`} aria-hidden="true">{drawings[name]}</div>;
}
