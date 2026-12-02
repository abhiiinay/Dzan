import { useId, useState } from 'react';

// A list of questions that open and close. Only one answer is open at a time.
//   items    – [{ id, q, a }, …]
//   openId / onToggle – optional: pass both to share one "open" answer across
//                       several lists (the FAQ page does this across its groups).
//   defaultOpen – id of the answer open at the start (when not controlled)
export default function FaqList({ items, openId, onToggle, defaultOpen = items[0]?.id ?? null }) {
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const controlled = onToggle !== undefined;
  const current = controlled ? openId : ownOpen;
  const toggle = (id) => {
    const next = current === id ? null : id;
    if (controlled) onToggle(next);
    else setOwnOpen(next);
  };
  const uid = useId();

  return (
    <div className="faq__items">
      {items.map((f) => {
        const key = f.id || f.q;
        const isOpen = current === key;
        const buttonId = `${uid}-${key}-q`;
        const panelId = `${uid}-${key}-a`;
        return (
          <div key={key} className={`faq__item${isOpen ? ' is-open' : ''}`}>
            <h3 className="faq__q">
              <button
                type="button"
                id={buttonId}
                className="faq__toggle"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(key)}
              >
                <span>{f.q}</span>
                <span className="faq__icon" aria-hidden="true" />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} className="faq__panel">
              <div>
                <p className="faq__answer">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
