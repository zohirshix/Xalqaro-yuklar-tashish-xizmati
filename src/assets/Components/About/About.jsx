import React from 'react';
import './About.css';

const About = () => {
  // Afzalliklar ro'yxati (oddiy massiv)
  const advantagesList = [
    "Tez yetkazib berish",
    "Xavfsiz xizmat",
    "Qulay narxlar",
    "Professional jamoa"
  ];

  // Info boxlar (oddiy massiv)
  const infoBoxes = [
    { text: "24/7 qo‘llab-quvvatlash", contact: true },
    { text: "Butun dunyo bo‘ylab xizmat" }
  ];

  return (
    <div className="about-section" id="about">
      <div className="container">
        {/* Services Section */}
        <div className="services-container" id="services">
          <div className="section-header">
            <h2>Bizning xizmatlar</h2>
            <p className="subtitle">Eng yaxshi transport xizmatlari</p>
          </div>
          <div className="service-details-row">
            <div className="service-text-content">
              <p>Biz yuk tashishda sifat va tezlikni kafolatlaymiz</p>
              <ul>
                <li><span>Og‘irligi:</span> 1kg - 1000kg</li>
                <li><span>Yo‘nalish:</span> O‘zbekiston ichida</li>
              </ul>

              <h3 className="service-title">Xalqaro tashish</h3>
              <p>Biz chet elga ham tez va ishonchli xizmat ko‘rsatamiz</p>
              <ul>
                <li><span>Og‘irligi:</span> 1kg - 5000kg</li>
                <li><span>Yo‘nalish:</span> Dunyo bo‘ylab</li>
              </ul>
              <p className="service-extra-info">Qo‘shimcha xizmatlar ham mavjud</p>
            </div>
            <div className="service-image-container">
              <img
                src="https://www.wtlogistic.uz/assets/About-left-bg-D-sG5c5Z.png"
                alt="Yuk mashinasi rasmi"
              />
            </div>
          </div>
        </div>

        {/* About Us Section */}
        <div className="about-us-container white-background">
          <div className="section-header">
            <h2>Biz haqimizda</h2>
            <p>Ishonchli logistika kompaniyasi</p>
          </div>

          <h3 className="about-title">Bizning afzalliklar</h3>
          <ul className="advantages-list">
            {advantagesList.map((item, index) => (
              <li key={index}><span>{item}</span></li>
            ))}
          </ul>

          <div className="info-box-grid">
            {infoBoxes.map((box, index) => (
              <div
                key={index}
                className={`info-box ${box.contact ? 'contact-info' : ''}`}
              >
                <p>{box.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
