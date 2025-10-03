import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { RouterProvider } from 'react-router-dom';
import { myRouter } from './router';
import { CartProvider } from './context/CartContext'; // импортируй свой контекст

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <CartProvider>
      <RouterProvider router={myRouter} />
    </CartProvider>
  </React.StrictMode>
);
