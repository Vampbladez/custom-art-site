import { useMemo, useState } from 'react';
import { CATEGORIES, CATEGORY_LABELS, WORKS } from '../data.js';
import Modal from './Modal.jsx';

export default function Works() {
  const [active, setActive] = useState('all');
  const [selected, setSelected] = useState(null);

  const visible = useMemo(
    () => (active === 'all' ? WORKS : WORKS.filter((work) => work.category === active)),
    [active]
  );

  return (
    <section className="section" id="works">
      <div className="container">
        <h2 className="section__title">Работы</h2>

        <div className="filters" role="group" aria-label="Фильтр по категориям">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`filter ${active === cat.id ? 'filter--active' : ''}`}
              aria-pressed={active === cat.id}
              onClick={() => setActive(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid">
          {visible.map((work) => (
            <button
              key={work.id}
              type="button"
              className="card"
              onClick={() => setSelected(work)}
            >
              <div className={`card__media card__media--${work.category}`}>
                {work.image ? (
                  <img src={work.image} alt={work.title} loading="lazy" />
                ) : (
                  <span className="card__soon">Фото скоро</span>
                )}
              </div>
              <div className="card__body">
                <span className="card__cat">{CATEGORY_LABELS[work.category]}</span>
                <h3 className="card__title">{work.title}</h3>
                <p className="card__tech">{work.technique}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && <Modal work={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
