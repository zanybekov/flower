import React from 'react';
import './News.css';

const newsData = [
  {
    id: 1,
    title: 'Открытие нового цветочного салона',
    date: '2025-09-10',
    summary: 'Мы рады сообщить об открытии нового цветочного салона в центре города. Приходите за свежими букетами и приятными сюрпризами!',
  },
  {
    id: 2,
    title: 'Скидки на букеты к осени',
    date: '2025-09-08',
    summary: 'В честь начала осени объявляем скидки до 20% на все сезонные букеты. Не пропустите!',
  },
  {
    id: 3,
    title: 'Как ухаживать за пионами',
    date: '2025-09-05',
    summary: 'Полезные советы по уходу за пионами, чтобы ваши букеты радовали дольше.',
  },
  {
    id: 4,
    title: 'Доставка цветов теперь и ночью',
    date: '2025-09-01',
    summary: 'Расширяем часы доставки — теперь ваш заказ доставят круглосуточно.',
  },
];

function News() {
  return (
    <div className="news-container">
      <h1>Новости</h1>
      <div className="news-list">
        {newsData.map(({ id, title, date, summary }) => (
          <div key={id} className="news-card">
            <h3>{title}</h3>
            <p className="news-date">{new Date(date).toLocaleDateString('ru-RU')}</p>
            <p className="news-summary">{summary}</p>
            <button className="btn-read-more">Читать далее</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default News;
