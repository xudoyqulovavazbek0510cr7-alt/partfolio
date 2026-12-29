import React, { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/portfolioData";
import lightningImg from "../assets/stickers/lightning-3d.png";
import flowerImg from "../assets/stickers/flower-real-3d.png";

export default function Contact() {
  const sectionRef = useRef(null);
  const [boltVisible, setBoltVisible] = useState(false);
  const [flowerVisible, setFlowerVisible] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    botcheck: "",
  });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const node = sectionRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      // Amount of #contact section visible from the top edge down
      const revealed = vh - rect.top;
      const ratio = revealed / Math.max(rect.height, 1);

      // Stage 1: halfway into Contact -> ONLY lightning drops down
      setBoltVisible(ratio >= 0.22 && rect.bottom > 100);
      // Stage 2: scrolled further down -> flower rises up behind link
      setFlowerVisible(ratio >= 0.62 && rect.bottom > 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleChange = (e) => {
    setStatus({ type: "", text: "" });
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    if (form.botcheck) return; // Honeypot spam protection

    const accessKey = process.env.REACT_APP_WEB3FORMS_KEY;
    if (!accessKey) {
      setStatus({
        type: "error",
        text: "Hali Web3Forms Access Key ulanmagan (.env fayliga REACT_APP_WEB3FORMS_KEY qo'shing).",
      });
      return;
    }

    setSending(true);
    setStatus({ type: "", text: "" });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Yangi xabar — xudoyqulov.dev (${form.name})`,
          from_name: "xudoyqulov.dev Portfolio",
          name: form.name,
          email: form.email,
          phone: form.phone || "Kiritilmagan",
          message: form.message || "Xabar matni yo'q",
        }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus({
          type: "success",
          text: "Rahmat! Xabaringiz Gmail orqali muvaffaqiyatli yuborildi. Tez orada bog'lanaman.",
        });
        setForm({ name: "", email: "", phone: "", message: "", botcheck: "" });
      } else {
        setStatus({
          type: "error",
          text: "Xabar yuborishda xatolik yuz berdi. Iltimos, qayta urinib ko'ring.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Internet ulanishini tekshiring va qayta urinib ko'ring.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="contact-section" ref={sectionRef}>
      <div
        className={`sticker-lightning-slot${boltVisible ? " is-visible" : ""}`}
        aria-hidden="true"
      >
        <img src={lightningImg} alt="" className="sticker-lightning-img" />
      </div>

      <div
        className={`sticker-flower-slot${flowerVisible ? " is-visible" : ""}`}
        aria-hidden="true"
      >
        <img src={flowerImg} alt="" className="sticker-flower-img" />
      </div>

      <div className="contact-inner">
        <div className="contact-left">
          <h2 className="contact-heading">
            LET&apos;S GET
            <br />
            IN TOUCH
          </h2>
          <a
            href={PROFILE.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-direct-link"
          >
            {PROFILE.telegramHandle} ↗
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name *"
            required
            className="contact-input"
            value={form.name}
            onChange={handleChange}
          />

          <div className="contact-form-row">
            <input
              type="email"
              name="email"
              placeholder="Email *"
              required
              className="contact-input"
              value={form.email}
              onChange={handleChange}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              className="contact-input"
              value={form.phone}
              onChange={handleChange}
            />
          </div>

          <textarea
            name="message"
            placeholder="Message"
            rows={4}
            className="contact-textarea"
            value={form.message}
            onChange={handleChange}
          />

          <input
            type="text"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            value={form.botcheck}
            onChange={handleChange}
            style={{ display: "none" }}
            aria-hidden="true"
          />

          <button
            type="submit"
            className="contact-submit-btn"
            disabled={sending}
          >
            {sending ? "SENDING..." : "SEND"}
          </button>

          {status.text && (
            <div
              className="contact-status"
              role="status"
              style={
                status.type === "error"
                  ? { background: "#dc2626", color: "#ffffff" }
                  : undefined
              }
            >
              {status.text}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
