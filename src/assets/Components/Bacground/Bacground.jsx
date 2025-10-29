import React, { useState } from "react";
import './Bacground.css';

export default function Background() {
  const [formData, setFormData] = useState({
    from: "",
    to: "",
    cargo: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const BOT_TOKEN = "8153739563:AAHZtFPQMElM33rckOp_E50b4xhNoYbJ2sY";
  const CHAT_ID = "6829388214";

  const handleSubmit = async (e) => {
    e.preventDefault();

    const message = `
🚚 *Yangi Yuk So'rovi*:

📍 *From:* ${formData.from}

🏁 *To:* ${formData.to}

📦 *Cargo:* ${formData.cargo}
📞 *Phone:* ${formData.phone}
`;

    try {
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          parse_mode: "Markdown",
        }),
      });

      alert("✅ Xabar muvaffaqiyatli yuborildi!");
      setFormData({ from: "", to: "", cargo: "", phone: "" });
    } catch (error) {
      alert("❌ Xabar yuborishda xato!");
      console.error(error);
    }
  };

  return (
    <div className="background">
      <div className="background-overlay">
        <div className="background-form-box fade-in">
          <div className="background-title">
            Fast and reliable international cargo transportation
          </div>

          <form className="background-form" onSubmit={handleSubmit}>
            <div className="background-input-group">
              <i className="fas fa-map-marker-alt"></i>
              <input
                type="text"
                placeholder="From"
                name="from"
                value={formData.from}
                onChange={handleChange}
                required
              />
            </div>

            <div className="background-input-group">
              <i className="fas fa-pencil-alt"></i>
              <input
                type="text"
                placeholder="To"
                name="to"
                value={formData.to}
                onChange={handleChange}
                required
              />
            </div>

            <div className="background-input-group">
              <i className="fas fa-box"></i>
              <input
                type="text"
                placeholder="Cargo Name"
                name="cargo"
                value={formData.cargo}
                onChange={handleChange}
                required
              />
            </div>

            <div className="background-input-group">
              <i className="fas fa-phone-alt"></i>
              <input
                type="text"
                placeholder="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="background-submit-btn">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
