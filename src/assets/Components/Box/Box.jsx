import React from 'react';
import './box.css';

const FeaturesSection = () => {
  const advantages = [
  ];

  const services = [
    {
      image: 'https://www.wtlogistic.uz/assets/uslug1-uPCUvYpj.svg',
      title: 'Avtomobil tashish',
      description: 'Yuklaringiz uchun ishonchli va samarali avtomobil tashish xizmatlarini taqdim etamiz'
    },
    {
      image: 'https://www.wtlogistic.uz/assets/uslug2-BAjZgUcU.svg',
      title: 'Yuklar konsolidatsiyasi',
      description: 'Yetkazib berishni optimallashtirish uchun bir nechta kichik yuklar partiyasini birlashtirish'
    },
    {
      image: 'https://www.wtlogistic.uz/assets/uslug3-DZ8f4Bw7.svg',
      title: 'Xitoydan yetkazib berish',
      description: 'Xitoydan yuklarni tez va ishonchli yetkazib berishni tashkil qilamiz'
    },
    {
      image: 'https://www.wtlogistic.uz/assets/uslug4-DeQp_9La.svg',
      title: 'Qiyin joylarga yetkazish',
      description: 'Eng uzoq va qiyin hududlarga yetkazib berish xizmatini amalga oshiramiz'
    },
    {
      image: 'https://www.wtlogistic.uz/assets/uslug5-BOhojed_.svg',
      title: 'Ombor xizmatlari',
      description: 'Yuklaringizni saqlash uchun zamonaviy ombor binolarini taqdim etamiz'
    }
  ];

  return (
    <div className="features-section">
      <div className="container">
        <div className="section-header">
          <h2>Bizning yetkazib berish <span className="highlight">Sizning afzalligingiz</span></h2>
          <p className="subtitle">Kompaniyaning asosiy maqsadi biznesni yuqori sifatli logistika, Yevropa va MDHning istalgan nuqtasiga yuklarni eng qulay va ishonchli bilan ta’minlashdan iborat.</p>
        </div>
        <div className="advantages-grid">
          {advantages.map((item, index) => (
            <div key={index} className="advantage-card">
              <div className="card-image-wrapper">
                <img src={item.image} alt={item.title} className="advantage-image" />
              </div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
        <div className="section-header services-header">
          <h2>Bizning Xizmatlar</h2>
        </div>
        <div className="services-grid">
          {services.map((item, index) => (
            <div key={index} className="service-card">
              <div className="service-image-wrapper">
                <img src={item.image} alt={item.title} className="service-image" />
              </div>
              <h5>{item.title}</h5>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;