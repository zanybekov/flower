import React from 'react';
import './Modal.css';

const Modal = ({ isOpen, onClose, product }) => {
  if (!isOpen || !product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✖</button>
        <h2>{product.title}</h2>
        <img src={product.image} alt="" style={{ width: '450px', maxHeight: '450px', objectFit: 'cover'}} />
        <p>{product.description}</p>
        <p><strong>Цена:</strong> {product.price} сом</p>
      </div>
    </div>
  );
};

export default Modal;
