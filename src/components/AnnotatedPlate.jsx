import { plates } from '../illustrations/index.js';
import './AnnotatedPlate.css';

const pct = ([left, top, width, height]) => ({ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` });

/** A drawing (or screenshot) with one annotation box that glides to the chosen part. */
export function AnnotatedPlate({ project, active, onSelect }) {
  const Drawing = plates[project.plate];
  const part = project.parts[active];
  const { image } = project;
  return (
    <figure className="plate">
      <div className="plate-frame">
        {image
          ? <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />
          : <div className="grain"><Drawing /></div>}
        {!image && (
          <>
            {/* Pointer shortcut only: the list beside the drawing is the accessible control. */}
            {project.parts.map((p, i) => (
              <span key={p.label} className="plate-hit" style={pct(p.box)} onClick={() => onSelect(i)} aria-hidden="true" />
            ))}
            <span className="anno plate-box" style={pct(part.box)} aria-hidden="true">
              <span className="anno-tag">{part.label}</span>
            </span>
          </>
        )}
      </div>
      {!image && <figcaption>Illustration of the app’s parts, not a screenshot.</figcaption>}
    </figure>
  );
}
