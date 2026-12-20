import { OTHER_SERVICES, STEPS } from '../data.js';

export default function Services() {
  return (
    <section className="section section--alt" id="more">
      <div className="container">
        <h2 className="section__title">Ещё я умею</h2>
        <div className="grid grid--3">
          {OTHER_SERVICES.map((item, index) => (
            <article className="service" key={item.title}>
              <span className="service__num">{String(index + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <h2 className="section__title section__title--sub">Как заказать</h2>
        <ol className="steps">
          {STEPS.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
