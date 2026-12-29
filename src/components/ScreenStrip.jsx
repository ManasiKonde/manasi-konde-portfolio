import './ScreenStrip.css';

/** Real app screens side by side. The chosen one opens fully, the rest stay as slices. */
export function ScreenStrip({ project, active, onSelect }) {
  return (
    <div className="strip">
      {project.parts.map(({ label, shot }, i) => (
        // Pointer shortcut only: the buttons below the screens are the accessible control.
        <div key={label} className={`strip-screen ${i === active ? 'is-active' : ''}`} onClick={() => onSelect(i)}>
          <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" />
        </div>
      ))}
    </div>
  );
}
