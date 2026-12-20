const TAGS = ['Одежда', 'Куклы OOAK', '3D-фигурки', 'Картины', 'Росписи стен'];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container">
        <h1 className="hero__title">
          Рисую на всём,<br />
          что можно <span className="accent">раскрасить</span>
        </h1>
        <p className="hero__text">
          Кастомизирую одежду, переделываю кукол, крашу 3D-фигурки, пишу картины и расписываю стены. Всё делаю вручную, в единственном экземпляре.
        </p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#works">Смотреть работы</a>
          <a className="btn btn--ghost" href="#contact">Заказать</a>
        </div>
        <ul className="tags">
          {TAGS.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
