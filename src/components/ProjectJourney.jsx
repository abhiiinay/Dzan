import { useMemo, useRef, useState } from 'react';
import SectionLabel from './SectionLabel';
import { ArrowLeft, ArrowRight, LogoMark } from './Icons';

// "Feb 2023 – Mar 2023", "Jul 2026 – ongoing" or "Upcoming"
function phaseRange(stages) {
  const first = stages[0];
  const last = stages[stages.length - 1];
  if (!first.date) return 'Upcoming';
  if (stages.length === 1 || first.date === last.date) return first.date;
  return `${first.date} – ${last.date || 'ongoing'}`;
}

// The project journey: a track of the 4 phases on top, then a stage viewer:
// one large photo on the left, the stages of the selected phase on the right.
// Click a phase, click a stage, use the arrows, or swipe the photo on a phone.
// Completed projects open on stage 01; projects still being built open on the current stage.
//   journey – from getJourney(project) in src/data/projects.js
export default function ProjectJourney({ journey, completed, num = '02' }) {
  const stages = useMemo(() => journey.flatMap((phase) => phase.stages), [journey]);
  const lastDone = stages.reduce((last, s, i) => (s.upcoming ? last : i), 0);
  const [active, setActive] = useState(completed ? 0 : lastDone);
  const [shot, setShot] = useState(0); // which photo, when a stage has more than one
  const mediaRef = useRef(null);
  const touchX = useRef(null);

  const stage = stages[active];
  const phase = journey.find((p) => p.id === stage.phase);
  const images = stage.images;
  const current = images[Math.min(shot, images.length - 1)];

  // All photos are stacked in the frame so switching stages fades smoothly
  const allImages = useMemo(() => {
    const seen = new Map();
    stages.forEach((s) => s.images.forEach((img) => !seen.has(img.src) && seen.set(img.src, img)));
    return [...seen.values()];
  }, [stages]);

  const go = (index, { reveal = false } = {}) => {
    const next = Math.max(0, Math.min(stages.length - 1, index));
    setActive(next);
    setShot(0);
    // On a phone the photo sits above the list: bring it back into view
    if (reveal && mediaRef.current) {
      const top = mediaRef.current.getBoundingClientRect().top;
      if (top < 0) window.scrollBy({ top: top - 90, behavior: 'smooth' });
    }
  };

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 45) go(active + (dx < 0 ? 1 : -1));
    touchX.current = null;
  };

  return (
    <section className="section section--bone pj">
      <div className="container">
        <div className="section-head">
          <div className="section-head__title">
            <SectionLabel num={num}>The journey</SectionLabel>
            <h2 className="h2">
              From first visit <span className="accent">to moving in</span>
            </h2>
          </div>
          <p className="lead">
            {completed
              ? 'Every stage of the project, from the first site visit to the day the family moved in. Choose a phase, then a stage.'
              : 'Every stage so far. Stages still to come are shown in grey and will be added as the work goes on.'}
          </p>
        </div>

        {/* ---- Phase track ---- */}
        <div className="pj-track" aria-label="Project phases">
          {journey.map((p) => {
            const done = p.stages.filter((s) => !s.upcoming).length;
            const isActive = p.id === phase.id;
            return (
              <button
                key={p.id}
                type="button"
                className={`pj-track__phase${isActive ? ' is-active' : ''}${done === 0 ? ' is-upcoming' : ''}`}
                aria-pressed={isActive}
                style={{ '--fill': `${(done / p.stages.length) * 100}%` }}
                onClick={() => go(stages.indexOf(p.stages[0]))}
              >
                <span className="pj-track__bar" aria-hidden="true" />
                <span className="pj-track__top">
                  <span className="pj-track__num">{p.num}</span>
                  <span className="pj-track__title">{p.title}</span>
                </span>
                <span className="pj-track__range">{phaseRange(p.stages)}</span>
                <span className="pj-track__dots" aria-hidden="true">
                  {p.stages.map((s) => (
                    <i key={s.id} className={`${s.upcoming ? 'is-upcoming' : ''}${s === stage ? ' is-active' : ''}`} />
                  ))}
                </span>
              </button>
            );
          })}
        </div>

        {/* ---- Stage viewer ---- */}
        <div className="pj-viewer">
          <div className="pj-viewer__media" ref={mediaRef} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            {allImages.map((img) => (
              <img
                key={img.src}
                src={img.src}
                alt={current?.src === img.src ? img.alt : ''}
                aria-hidden={current?.src === img.src ? undefined : 'true'}
                className={`pj-viewer__img${current?.src === img.src ? ' is-active' : ''}`}
                loading="lazy"
              />
            ))}

            {current ? (
              <span className="pj-viewer__caption">
                <span>{stage.num}</span>
                {stage.name}
                {stage.date && <span className="pj-viewer__caption-date">{stage.date}</span>}
              </span>
            ) : (
              // No photo for this stage: a text panel instead
              <div key={stage.id} className={`pj-viewer__empty${stage.placeholder ? ' pj-viewer__empty--needed' : ''}`}>
                <LogoMark className="pj-viewer__empty-mark" />
                <span className="pj-viewer__empty-num">{stage.num}</span>
                <span className="pj-viewer__empty-name">{stage.name}</span>
                <span className="pj-viewer__empty-text">
                  {stage.upcoming
                    ? 'Upcoming. Photos will be added as the work goes on.'
                    : stage.placeholder
                      ? `[${stage.placeholder}] · image needed`
                      : stage.note}
                </span>
              </div>
            )}

            {images.length > 1 && (
              <div className="pj-viewer__thumbs">
                {images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    className={i === shot ? 'is-active' : ''}
                    aria-label={`Photo ${i + 1} of ${images.length}`}
                    aria-pressed={i === shot}
                    onClick={() => setShot(i)}
                  >
                    <img src={img.src} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pj-viewer__side">
            <div className="pj-viewer__phase">
              <span className="pj-viewer__phase-num">{phase.num}</span>
              <h3 className="pj-viewer__phase-title">{phase.title}</h3>
              <span className="pj-viewer__phase-range">{phaseRange(phase.stages)}</span>
            </div>

            <ol className="pj-list">
              {phase.stages.map((s) => {
                const isActive = s === stage;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      className={`pj-list__item${isActive ? ' is-active' : ''}${s.upcoming ? ' is-upcoming' : ''}`}
                      aria-current={isActive ? 'step' : undefined}
                      onClick={() => go(stages.indexOf(s), { reveal: true })}
                    >
                      <span className="pj-list__num">{s.num}</span>
                      <span className="pj-list__name">{s.name}</span>
                      <span className="pj-list__date">{s.date || 'Upcoming'}</span>
                      {isActive && s.note && <span className="pj-list__note">{s.note}</span>}
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="pj-viewer__nav">
              <span className="pj-viewer__count">
                Stage {stage.num} <span>/ {String(stages.length).padStart(2, '0')}</span>
              </span>
              <button
                type="button"
                className="circle-btn"
                aria-label="Previous stage"
                disabled={active === 0}
                onClick={() => go(active - 1)}
              >
                <ArrowLeft />
              </button>
              <button
                type="button"
                className="circle-btn circle-btn--solid"
                aria-label="Next stage"
                disabled={active === stages.length - 1}
                onClick={() => go(active + 1)}
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
