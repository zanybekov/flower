import React from 'react'
import ProductCard from '../components/ProductCard/ProductCard'
import './Catalog.css'
import {products} from '../data/products'


function Catalog() {
  return (
    <div>
      <h1 className='catalog-text'>Каталог товаров</h1>
      <div className="cards-container">
  {products.map((flower) => (
    <ProductCard
      key={flower.id}
      id={flower.id}
      name={flower.name}
      desc={flower.description}
      price={flower.price}
      image={flower.image}
    />
  ))}
</div>
    </div>
  )
}

export default Catalog