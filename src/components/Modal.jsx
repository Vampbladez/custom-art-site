import { useEffect, useRef } from 'react';
import { CATEGORY_LABELS } from '../data.js';

export default function Modal({ work, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    // Убираем слушатель и возвращаем прокрутку при закрытии
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="modal" onClick={onClose}>
      <div
        className="modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-label={work.title}
        onClick={(event) => event.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="modal__close" onClick={onClose} aria-label="Закрыть">
          ×
        </button>
        <div className={`modal__media card__media--${work.category}`}>
          {work.image ? <img src={work.image} alt={work.title} /> : <span className="card__soon">Фото скоро</span>}
        </div>
        <div className="modal__body">
          <span className="card__cat">{CATEGORY_LABELS[work.category]}</span>
          <h3 className="modal__title">{work.title}</h3>
          <p className="card__tech">{work.technique}</p>
          <p className="modal__text">{work.description}</p>
          <a className="btn btn--primary" href="#contact" onClick={onClose}>
            Заказать похожее
          </a>
        </div>
      </div>
    </div>
  );
}
