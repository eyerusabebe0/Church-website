import React from 'react';
import CrossDivider from './CrossDivider';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <CrossDivider variant="footer" />
        <p className="site-footer__title">ቤተክርስቲያን እግዚአብሔር ቤት</p>
        <p>አድራሻ: ቅድስት ማርያም ቤተክርስቲያን, አዲስ አበባ</p>
        <p>ስልክ: +0111866453 | ኢሜይል: beteegzabher@gmail.com</p>
        <p className="site-footer__fine">© 2025 መብቶች የተጠበቁ</p>
      </div>
    </footer>
  );
}

export default Footer;