import React, { useState } from 'react';
import './Gallery.css';

import img1 from '../images/img1.jpg';
import img2 from '../images/img2.jpg';
import img3 from '../images/img3.jpg';
import img4 from '../images/img4.jpg';
import img5 from '../images/img5.jpg';
import img6 from '../images/img6.jpg';
import img7 from '../images/img7.jpg';
import img8 from '../images/img8.jpg';

const products = [
  {
    id: 1,
    name: 'Хризантема "Бигуди" 3 шт',
    price: 2490,
    image: img1,
    availability: true,
    tags: ['Сезонные'],
  },
  {
    id: 2,
    name: 'Хризантема "Бигуди" 5 шт',
    price: 3490,
    image: img2,
    availability: true,
    tags: ['Сезонные'],
  },
  {
    id: 3,
    name: 'Хризантема "Бигуди" 5 шт с Эвкалиптом',
    price: 4290,
    image: img3,
    availability: true,
    tags: ['Сезонные'],
  },
  {
    id: 4,
    name: 'Хризантема "Бигуди" 7 шт с Эвкалиптом',
    price: 5290,
    image: img4,
    availability: true,
    tags: ['Сезонные'],
  },
  {
    id: 5,
    name: 'Хризантема "Бигуди" 9 шт с Эвкалиптом',
    price: 7590,
    image: img5,
    availability: true,
    tags: ['Сезонные'],
  },
  {
    id: 6,
    name: 'Букет из Хризантемы и Хамелиума',
    price: 7990,
    image: img6,
    availability: true,
    tags: ['Сезонные'],
  },
  {
    id: 7,
    name: 'Букет из Пионов с Маттиолой - комплимент',
    price: 3490,
    image: img7,
    availability: true,
    tags: ['Сезонные'],
  },
  {
    id: 8,
    name: 'Букет из розовых Пионов и Маттиолы',
    price: 8053,
    image: img8,
    availability: true,
    tags: ['Сезонные'],
  },
];

const tags = ['Сезонные', 'Популярные', 'Акция', 'Новинка', 'Хит'];

function Gallery() {
  const [activeTag, setActiveTag] = useState('Сезонные');

  const filteredProducts = products.filter((product) =>
    product.tags.includes(activeTag)
  );

  return (
    <div className="gallery-container">
      <h1>Цветочная Галерея</h1>

      <div className="tags-filter">
        {tags.map((tag) => (
          <button
            key={tag}
            className={tag === activeTag ? 'active' : ''}
            onClick={() => setActiveTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image-wrapper">
              <img src={product.image} alt={product.name} />
              {product.tags.includes('Сезонные') && (
                <span className="label seasonal">СЕЗОННЫЕ</span>
              )}
            </div>
            <h3>{product.name}</h3>
            <p>{product.price.toLocaleString()} ₽</p>
            <p className={product.availability ? 'in-stock' : 'out-stock'}>
              {product.availability ? 'В наличии' : 'Нет в наличии'}
            </p>
            <button className="btn-add-to-cart">В корзину</button>
            <button className="btn-favorite">♡</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;
