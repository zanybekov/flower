import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { products } from '../data/products'
import './Flower.css'

function Flower() {
  const { id } = useParams()
  const product = products.find((p) => p.id === Number(id)) 

  if (!product) {
    return <h2>Товар не найден</h2>
  }

  return (
    <div className="flower-container">
      <div className="flower-card">
        <div className="flower-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="flower-info">
          <h1 className="flower-title">{product.name}</h1>
          <p className="flower-desc"><b>Описание:</b> {product.description}</p>
          <p className="flower-price"><b>Цена:</b> {product.price} сом</p>
          <p className="flower-type"><b>Виды:</b> {product.type}</p>
          <p className="flower-care"><b>Уход:</b> {product.care}</p>

          <button className="flower-btn">Добавить в корзину</button>
          <Link to="/catalog" className="back-link">← Назад в каталог</Link>
        </div>
      </div>
    </div>
  )
}

export default Flower