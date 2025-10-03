import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeart } from 'react-icons/fa';
import './Favorite.css';

function Favorites() {
  return (
    <div className="favorites">
      <FaHeart className="favorites__icon" />

      <h1 className="favorites__title">Избранное пусто</h1>

      <p className="favorites__text">
        Вы ещё не добавили товары в избранное. Перейдите в каталог и выберите что-то прекрасное.
      </p>

      <Link to="/catalog">
        <button className="favorites__button">Перейти в каталог</button>
      </Link>
    </div>
  );
}

export default Favorites;
