import React from 'react';
import './About.css';
import dostavkaimg from '../images/dostavkavbishkeke.jpg';



function About() {
  return (
    <>
      <div className="container">
        <h1 className="h1h2 h1">О нас</h1>

        <h2 className="h1h2 h2">Лучшие букеты в Бишкеке — Цветочный дворик не шутит</h2>

        <p className="p">
          Мы не просто торгуем цветами — мы знаем своё дело и гарантируем{' '}
          <strong className="strong">доставку цветов в Бишкеке</strong> и по всему Кыргызстану. Сотрудничаем с топовыми тепличными комплексами России и поставщиками из Эквадора, Голландии и Кении.
        </p>

        <p className="p">
          Мы постоянно прокачиваем качество сервиса и продукции.{' '}
          <strong className="strong">Цветочный Дворик — лидер рынка</strong>, и мы не собираемся сдаваться.
        </p>

        <p className="p">
          <strong className="strong">Наша миссия:</strong> приносить радость и удовольствие через{' '}
          <strong className="strong">покупку цветов</strong>, которые запомнятся.
        </p>

        <h2 className="h1h2 h2">Чем мы занимаемся</h2>

        <p className="p">
          Любой букет — от простого до сложного — будет доставлен в любую точку{' '}
          <strong className="strong">Бишкека</strong> всего за 2 часа после заказа. Забыл поздравить? Не беда! Исправим ситуацию и устроим сюрприз, который взорвет эмоции. Хотите удивить любимого человека необычным и изысканным букетом? Мы готовы!
        </p>

        <p className="p">
          Наши профи-флористы создадут шедевр под любые пожелания. Вся команда работает на 100% —{' '}
          <strong className="strong">доставка свежих цветов в срок</strong> гарантирована. Качество обслуживания — наш главный приоритет.
        </p>

        <h2 className="h1h2 h2">Почему выбирают Цветочный Дворик:</h2>

        <ul className="ul">
          <li className="li">Низкие цены без компромиссов</li>
          <li className="li">Только свежие цветы высшей категории качества</li>
          <li className="li">Огромный ассортимент: российские, голландские, эквадорские и кенийские розы, букеты, корзины, сердца из роз и евробукеты</li>
          <li className="li">Молниеносная доставка 24/7 — от 2 часов с момента звонка, включая ночные часы</li>
          <li className="li">Профессиональные флористы с опытом</li>
          <li className="li">Быстрый рост и признание клиентов и партнёров</li>
        </ul>
      </div>

      {/* <footer className="footer">
      <div className="footer-left">
        <h3>О НАС</h3>
        <p>
          В Интернет-магазине «Fowerhouse.kg» вы можете заказать доставку цветов на дом для ваших близких в Бишкеке.
          Вам нужно только оформить заказ, и мы привезем подарок по нужному адресу на дом или в офис!
        </p>
        <p>📞 +996 (773)799888</p>
        <img
          src={dostavkaimg}
          alt="Доставка цветов в Бишкеке"
          className="footer-image"
        />
      </div>
      <div className="footer-right">
        <div className="footer-column">
          <h4>НАШИ УСЛУГИ</h4>
          <ul>
            <li>О нас</li>
            <li>История заказов</li>
            <li>Клиентское обслуживание</li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>ПОДДЕРЖКА</h4>
          <ul>
            <li>Мы на карте</li>
            <li>Расширенный поиск</li>
            <li>Контакты</li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>МОЙ ПРОФИЛЬ</h4>
          <ul>
            <li>Мой профиль</li>
            <li>История заказов</li>
            <li>Скидки</li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>ИНФОРМАЦИЯ</h4>
          <ul>
            <li>О нас</li>
            <li>Реквизиты</li>
            <li>Пользовательское соглашение</li>
            <li>Политика конфиденциальности</li>
          </ul>
        </div>
        <div className="footer-socials">
          <h4>МЫ В СОЦ. СЕТЯХ</h4>
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon fb">f</a>
          <a href="skype:live:your_skype_id?chat" target="_blank" rel="noopener noreferrer" className="social-icon skype">s</a>
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon insta">i</a>
        </div>
      </div>
    </footer> */}
    </>
  );
}

export default About;