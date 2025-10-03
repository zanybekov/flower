import React from 'react';
import './Team.css';

const teamMembers = [
  {
    name: 'Аруна',
    age: 26,
    role: 'Основатель',
    profession: 'Флорист и дизайнер',
    workHours: '9:00 - 18:00',
    photo: 'https://via.placeholder.com/250x250.png?text=Аруна'
  },
  {
    name: 'Ахмет',
    age: 30,
    role: 'Менеджер по продажам',
    profession: 'Коммуникации и логистика',
    workHours: '10:00 - 19:00',
    photo: 'https://via.placeholder.com/250x250.png?text=Ахмет'
  },
  {
    name: 'Адилет',
    age: 28,
    role: 'Флорист',
    profession: 'Создание букетов и композиций',
    workHours: '8:00 - 17:00',
    photo: 'https://via.placeholder.com/250x250.png?text=Адилет'
  },
  {
    name: 'Азимбек',
    age: 27,
    role: 'Курьер',
    profession: 'Доставка и логистика',
    workHours: '10:00 - 20:00',
    photo: 'https://via.placeholder.com/250x250.png?text=Азимбек'
  },
  {
    name: 'Турсунай',
    age: 25,
    role: 'Дизайнер упаковки',
    profession: 'Упаковка и декоратор',
    workHours: '9:00 - 18:00',
    photo: 'https://via.placeholder.com/250x250.png?text=Турсунай'
  },
  {
    name: 'Актан',
    age: 29,
    role: 'Маркетолог',
    profession: 'Продвижение и реклама',
    workHours: '10:00 - 19:00',
    photo: 'https://via.placeholder.com/250x250.png?text=Актан'
  },
  {
    name: 'Кутман',
    age: 31,
    role: 'Финансовый менеджер',
    profession: 'Бюджет и закупки',
    workHours: '9:00 - 18:00',
    photo: 'https://via.placeholder.com/250x250.png?text=Кутман'
  },
  {
    name: 'Абдулазиз',
    age: 15,
    role: 'Финансовый менеджер',
    profession: 'Бюджет и закупки',
    workHours: '9:00 - 18:00',
    photo: 'https://via.placeholder.com/250x250.png?text=Кутман'
  },
];

function Team() {
  return (
    <div className="team-page">
      <h2>Наша команда</h2>
      <p className="team-description">
        Каждый член нашей команды — профессионал своего дела. Мы объединяем креативность, опыт и страсть к флористике, 
        чтобы создавать незабываемые моменты для наших клиентов.
      </p>
      <div className="team-cards">
        {teamMembers.map(member => (
          <div className="team-card" key={member.name}>
            <div className="team-photo">
              <img src={member.photo} alt={member.name} />
            </div>
            <div className="team-info">
              <h3>{member.name}</h3>
              <p><b>Роль:</b> {member.role}</p>
              <p><b>Профессия:</b> {member.profession}</p>
              <p><b>Возраст:</b> {member.age} лет</p>
              <p><b>Режим работы:</b> {member.workHours}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Team;