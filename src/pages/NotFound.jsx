import React from 'react';
import './NotFound.css';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="not-found">
      <h1 className="not-found__code">404</h1>
      <h2 className="not-found__title">Страница недоступна</h2>
      <p className="not-found__text">
        Страница недоступна{' '}
        <Link to="/" className="not-found__link">
          Главная
        </Link>
      </p>
    </div>
  );
}

export default NotFound;
