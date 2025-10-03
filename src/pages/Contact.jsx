import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Тут можно добавить логику отправки формы
    setSubmitted(true);
  };

  return (
    <div className="contact-container">
      <h1>Контакты</h1>
      <div className="contact-content">
        <div className="contact-info">
          <h2>Наши контакты</h2>
          <p><strong>Адрес:</strong> ул. Цветочная, д. 15, Москва</p>
          <p><strong>Телефон:</strong> +7 (965) 188-28-28</p>
          <p><strong>Email:</strong> info@flowergallery.ru</p>
          <p><strong>Время работы:</strong> Пн-Вс: 9:00 - 21:00</p>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          {submitted ? (
            <p className="thank-you-message">Спасибо за ваше сообщение! Мы скоро свяжемся с вами.</p>
          ) : (
            <>
              <label>
                Имя
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Ваше имя"
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="example@mail.com"
                />
              </label>
              <label>
                Сообщение
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Ваше сообщение"
                  rows="5"
                />
              </label>
              <button type="submit" className="btn-submit">Отправить</button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}

export default Contact;
