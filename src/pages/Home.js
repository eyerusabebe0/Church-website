import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <section className="hero">
        <img
          className="hero__bg"
          src="https://www.reviewofreligions.org/wp-content/uploads/2022/11/shutterstock_1478842007-1024x683.jpg"
          alt="church"
        />
        <div className="hero__overlay" />
        <div className="hero__content">
          <svg className="hero__cross" viewBox="0 0 30 30" fill="none" aria-hidden="true">
            <g stroke="#d4af37" strokeWidth="1.4">
              <path d="M15 4 L15 26 M4 15 L26 15" strokeLinecap="round" />
              <circle cx="15" cy="15" r="4" />
            </g>
          </svg>

          <span className="eyebrow">እንኳን ደህና መጡ</span>
          <h1>ወደ ቤተክርስቲያናችን በሰላም መጡ</h1>

          <blockquote className="hero__quote">
            ወደ እግዚአብሔር ቤት እንሄድ ባሉኝ ጊዜ ደስ ይበለኝ ነበር። — መዝሙረ ዳዊት 122፡1
          </blockquote>

          <p className="hero__lede">
            ይህ ድረ-ገጽ ቤተክርስቲያናችንን በቀላልና በግልጽ መልኩ ለመዳሰስ የተዘጋጀ ነው።
          </p>

          <div className="hero__actions">
            <Link className="btn" to="#">መጽሐፍ ቅዱስ</Link>
            <Link className="btn btn--solid" to="#">ውዳሴ ማርያም</Link>
          </div>
        </div>

      
      </section>

      <main>
        <section className="welcome">
          <div className="welcome__text">
            <span className="eyebrow">ማንነታችን</span>
            <h2>የመንፈሳዊ ቤተሰብ አካል ይሁኑ</h2>
            <p>
              ቤተክርስቲያናችን ለሁሉም ክፍት በር ያላት፣ በፍቅርና በእምነት የተመሰረተች ማህበረሰብ ናት። ማንኛውም ሰው
              በማንኛውም የሕይወት ደረጃ ላይ ቢሆን፣ በደስታ እንቀበላለን።
            </p>
            <p>
              በየሳምንቱ የሚደረጉ አገልግሎቶች፣ የመዝሙር ጊዜያት፣ እና የጸሎት ጉባኤዎች የመንፈሳዊ ጉዞዎን አብረው
              እንዲያግዙ ተዘጋጅተዋል።
            </p>
            <Link className="btn btn--solid" to="/about">ስለ እኛ የበለጠ ይወቁ</Link>
          </div>
          <div className="welcome__image">
            <img
              src="https://www.shutterstock.com/image-photo/axum-ethiopia-march-2014-people-260nw-1474532402.jpg"
              alt="Congregation gathering"
            />
          </div>
        </section>
      </main>

      <section className="info-band">
        <div className="info-grid">
          <div className="info-card">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 3" strokeLinecap="round" />
            </svg>
            <h3>የአገልግሎት ሰዓት</h3>
            <p>ቅዳሜ እና እሁድ — ጠዋት 3:00 ጀምሮ</p>
          </div>
          <div className="info-card">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 21s7-6.5 7-11a7 7 0 1 0-14 0c0 4.5 7 11 7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <h3>አድራሻ</h3>
            <p>ቅድስት ማርያም ቤተክርስቲያን, አዲስ አበባ</p>
          </div>
          <div className="info-card">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M17 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
              <circle cx="10" cy="7" r="4" />
              <path d="M23 20v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <h3>ይቀላቀሉ</h3>
            <p>ለወጣቶች፣ ለመዝሙር እና ለጸሎት አገልግሎት ይመዝገቡ</p>
          </div>
        </div>
      </section>

      <main>
        <section className="cta-band">
          <span className="eyebrow">ቀጣይ እርምጃ</span>
          <h2>ዛሬውኑ ይመዝገቡ</h2>
          <p>ለአገልግሎት ወይም ለትምህርት ለመመዝገብ ከታች ያለውን ቁልፍ ይጫኑ።</p>
          <div className="hero__actions">
            <Link className="btn btn--solid" to="/register">ይመዝገቡ</Link>
            <Link className="btn" to="/contact">ያግኙን</Link>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;