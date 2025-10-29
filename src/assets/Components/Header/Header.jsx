import React from 'react';
import './Header.css';
import eng from './Header.img/eng.jpg';
import uzb from './Header.img/uzb.jpg';

const Header = () => {

  const sendMessageToTelegram = async () => {
    const name = prompt("Ismingizni kiriting:");
    const message = prompt("Xabaringizni kiriting:");

    if (!name || !message) {
      alert("Iltimos, ism va xabarni to‘liq kiriting!");
      return;
    }

    const botToken = "8153739563:AAHZtFPQMElM33rckOp_E50b4xhNoYbJ2sY";
    const chatId = "6829388214";
    const text = `🧾 Yangi xabar:\n👤 Ism: ${name}\n💬 Xabar: ${message}`;

    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: text,
          parse_mode: "HTML"
        })
      });

      if (response.ok) {
        alert("✅ Xabar yuborildi!");
      } else {
        alert("❌ Xabar yuborishda xatolik yuz berdi!");
      }
    } catch (error) {
      console.error("Telegram xatosi:", error);
      alert("⚠️ Tarmoqda xatolik yuz berdi!");
    }
  };

  return (
    <header className="header">
      
      <div className="header__container container">
        <h1 className="header__logo">WTL</h1>

        <nav className="header__nav">
          <a href="#home" className="nav__link">Home</a>
          <a href="#about" className="nav__link">About</a>
          <a href="#services" className="nav__link">Services</a>
          <a href="#dimensions" className="nav__link">Car Dimensions</a>
          <a href="#advantages" className="nav__link">Advantages</a>
          <a href="#contact" className="nav__link">Contact</a>
        </nav>

        <div className="header__actions">
          <button className="contact__btn" onClick={sendMessageToTelegram}>
            Contact Us
          </button>
          <div className="lang__switch">
            <img src={eng} alt="English" className="lang__icon" />
            <img src={uzb} alt="Uzbek" className="lang__icon" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
