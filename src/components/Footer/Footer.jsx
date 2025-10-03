import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <h2>Footer</h2>
      <p>
        Приобретайте Букеты цветов и композиции на сайте интернет-магазина «CrazyLove.kg» — мы работаем в Бишкеке и по всему Кыргызстану! Для удобства выбора товаров вы можете воспользоваться фильтрами и сортировкой по цене, наличию, популярности и другим параметрам.
        У нас представлен огромный выбор товаров для праздника! Оформляйте заказ через корзину сайта, если знаете что хотите купить. А если нужна бесплатная консультация - звоните по номеру 0500 014 020.
      </p>
      <div className="social-icons">
        <a href="https://www.facebook.com/?locale=ru_RU" className="facebook">Facebook</a>
        <a href="https://x.com/" className="twitter">Twitter</a>
        <a href="https://www.google.com/?hl=ru" className="google">Google</a>
        <a href="https://github.com/" className="github">GitHub</a>
        <a href="https://ru.linkedin.com/" className="linkedin">LinkedIn</a>
      </div>
    </footer>
  );
}

export default Footer;