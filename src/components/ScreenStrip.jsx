import './ScreenStrip.css';

/** Real app screens side by side. The chosen one opens fully, the rest stay as slices. */
export function ScreenStrip({ project, active, onSelect }) {
  return (
    <figure className="strip">
      <div className="strip-row">
        {project.parts.map(({ label, shot }, i) => (
          // Pointer shortcut only: the list beside the screens is the accessible control.
          <div key={label} className={`strip-screen ${i === active ? 'is-active' : ''}`} onClick={() => onSelect(i)}>
            <span className="anno strip-box" aria-hidden="true"><span className="anno-tag">{label}</span></span>
            <div className="strip-clip"><img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" /></div>
          </div>
        ))}
      </div>
      <figcaption>{project.shotsCaption}</figcaption>
    </figure>
  );
}
