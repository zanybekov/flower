import React from 'react';
import './Basket.css';
import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa'; // импорт иконки

function Basket() {
  return (
    <div className="basket">
      <FaShoppingCart className="basket__icon" />

      <h1 className="basket__title">Ваша корзина пуста</h1>

      <p className="basket__text">
        Похоже, вы ещё не добавили товары. Перейдите в каталог, чтобы начать покупки.
      </p>

      <Link to="/catalog">
        <button className="basket__button">Перейти в каталог</button>
      </Link>
    </div>
  );
}

export default Basket;
