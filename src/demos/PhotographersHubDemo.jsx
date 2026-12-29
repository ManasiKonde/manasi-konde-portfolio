import { ArrowLeft, Bookmark, CalendarDays, MessageSquare, Phone as Call, UserRound } from 'lucide-react';
import { Phone, Stage } from '../stageshow/index.js';
import './PhotographersHubDemo.css';

// A client asks whether a photographer is free: profile, date picker, confirmation.
// Order, wording and colours follow the app's screens. The profile is a sample.
const DATE = '16/7/2022';
const START = { page: false, picker: false, day: null, date: '', toast: false };
const REST = { wide: { x: 482, y: 500 }, compact: { x: 290, y: 500 } };
const SHOTS = [
  ['#e9a15f', '#8d4a3c'], ['#9fc0cf', '#3f6b7c'], ['#d8c7ac', '#6e5a45'],
  ['#b8c6a0', '#4e6642'], ['#d9a7a0', '#7b3f4b'], ['#a9b1cc', '#434c72'],
];

const script = async (a) => {
  await a.wait(900);
  await a.click('availability');
  a.put({ page: true });
  await a.wait(900);
  await a.click('date');
  a.put({ picker: true });
  await a.wait(750);
  await a.click('day');
  a.put({ day: 16 });
  await a.wait(550);
  await a.click('ok');
  a.put({ picker: false, date: DATE });
  await a.wait(800);
  await a.click('check');
  await a.wait(250);
  a.put({ toast: true });
  await a.move(REST[a.layout]);
  await a.wait(2700);
  a.put({ toast: false });
  await a.wait(350);
  await a.click('back');
  a.put({ page: false });
  await a.wait(600);
  // Clears the form while the profile covers it.
  await a.snap({ day: null, date: '' });
  await a.move(REST[a.layout]);
  await a.wait(500);
};

export default function PhotographersHubDemo({ playing }) {
  return (
    <Stage
      className="ph"
      width={560}
      height={620}
      compact={{ below: 460, width: 350, height: 560 }}
      initial={START}
      poster={{ page: true, picker: false, day: 16, date: DATE, toast: true }}
      script={playing ? script : undefined}
      cursor={{ at: REST, style: 'touch' }}
    >
      {(s, rect, layout) => (
        <Phone frame="android" dark width={layout === 'compact' ? 318 : 376} className="ph-phone">
          <div className="ph-screen" data-back={s.page || undefined}>
            <div className="ph-status" />
            <ArrowLeft className="ph-back" size={26} />
            <span className="ph-avatar"><UserRound size={54} /></span>
            <div className="ph-name">Sample photographer</div>
            <div className="ph-city">Pune</div>
            <div className="ph-actions"><span><Call size={22} /></span><span><MessageSquare size={22} /></span><span><Bookmark size={22} /></span></div>
            <div className="ph-heading">Recent work:</div>
            <div className="ph-shots">
              {SHOTS.map(([sky, land]) => (
                <svg key={sky} viewBox="0 0 110 84"><path fill={sky} d="M0 0h110v84H0z" /><circle cx="78" cy="30" r="11" fill="#fff" opacity=".7" /><path fill={land} d="M0 62 34 34l24 22 16-12 36 26v14H0z" /></svg>
              ))}
            </div>
            <div className="ph-button ph-availability" data-target="availability">Check availability</div>
          </div>

          <div className="ph-screen ph-check" data-open={s.page || undefined}>
            <div className="ph-status" />
            <span className="ph-back" data-target="back"><ArrowLeft size={26} /></span>
            <CalendarDays className="ph-calendar" size={170} strokeWidth={1.25} />
            <div className="ph-ask">Choose a date to hire a photographer for</div>
            <div className="ph-date" data-target="date" data-empty={!s.date || undefined}>{s.date || '00/00/0000'}</div>
            <div className="ph-button" data-target="check" data-off={!s.date || undefined}>Check date</div>
            <div className="ph-toast" data-show={s.toast || undefined}>We will let you know once the photographer confirms {DATE} is available</div>

            <div className="ph-scrim" data-show={s.picker || undefined}>
              <div className="ph-picker">
                <div className="ph-picker-head"><small>2022</small>{s.day ? 'Sat, 16 Jul' : 'Fri, 1 Jul'}</div>
                <div className="ph-month">July 2022</div>
                <div className="ph-days">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <i key={i}>{d}</i>)}
                  {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                    <span key={d} data-target={d === 16 ? 'day' : undefined} data-on={d === (s.day ?? 1) || undefined} style={d === 1 ? { gridColumnStart: 6 } : undefined}>{d}</span>
                  ))}
                </div>
                <div className="ph-picker-foot"><span>Cancel</span><span data-target="ok">OK</span></div>
              </div>
            </div>
          </div>
        </Phone>
      )}
    </Stage>
  );
}
