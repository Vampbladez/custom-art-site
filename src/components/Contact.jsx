import { useState } from 'react';
import { SITE } from '../data.js';

const TYPES = ['Одежда', 'Кукла', 'Фигурка', 'Картина', 'Роспись стен', 'Другое'];

export default function Contact() {
  const [form, setForm] = useState({ name: '', type: TYPES[0], message: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Укажите, как к вам обращаться';
    if (form.message.trim().length < 10) next.message = 'Опишите задачу хотя бы в нескольких словах';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(`Заказ: ${form.type}`);
    const body = encodeURIComponent(`Меня зовут ${form.name}.\n\n${form.message}`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section" id="contact">
      <div className="container contact">
        <div>
          <h2 className="section__title">Расскажите, что хотите</h2>
          <p className="contact__text">
            Опишите идею, я отвечу с вариантами, сроками и стоимостью. Быстрее всего ответ приходит в Telegram.
          </p>
          <a className="btn btn--primary" href={`https://t.me/${SITE.telegram}`} target="_blank" rel="noreferrer">
            Написать в Telegram
          </a>
        </div>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <label>
            Имя
            <input name="name" value={form.name} onChange={handleChange} placeholder="Как к вам обращаться" />
            {errors.name && <span className="form__error">{errors.name}</span>}
          </label>
          <label>
            Что нужно
            <select name="type" value={form.type} onChange={handleChange}>
              {TYPES.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>
          <label>
            Описание
            <textarea name="message" rows="4" value={form.message} onChange={handleChange} placeholder="Идея, размер, сроки, референсы" />
            {errors.message && <span className="form__error">{errors.message}</span>}
          </label>
          <button type="submit" className="btn btn--primary">Отправить на почту</button>
        </form>
      </div>
    </section>
  );
}
