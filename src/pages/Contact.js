import React from 'react';

function Contact() {
  return (
    <div>
      <main>
        <span className="eyebrow">ያግኙን</span>
        <h1>Contact Us</h1>

        <div className="contact-grid">
          <div className="card contact-card">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M4 5c0 8.5 6.5 15 15 15l2-4-5-2-2 2c-2.5-1-4-2.5-5-5l2-2-2-5-4 1z" strokeLinejoin="round" />
            </svg>
            <h3>ስልክ</h3>
            <p><a href="tel:+0111866453">+0111866453</a></p>
          </div>

          <div className="card contact-card">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M4 6l8 7 8-7" />
            </svg>
            <h3>ኢሜይል</h3>
            <p><a href="mailto:beteegzabher@gmail.com">beteegzabher@gmail.com</a></p>
          </div>

          <div className="card contact-card">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 21s7-6.5 7-11a7 7 0 1 0-14 0c0 4.5 7 11 7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <h3>አድራሻ</h3>
            <p>ቅድስት ማርያም ቤተክርስቲያን</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Contact;