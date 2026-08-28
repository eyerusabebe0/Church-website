import React from 'react';
import CrossDivider from '../components/CrossDivider';

function About() {
  return (
    <div>
      <main>
        <span className="eyebrow">ታሪካችን</span>
        <h1>ቤተክርስቲያናችን</h1>

        <p className="about-lede">
          ቤተክርስቲያናችን ከብዙ ዓመታት በፊት በእግዚአብሔር ጸጋ የተጀመረች ማሕበረ ቅዱሳን ናት። ከመጀመሪያዋ ቀን ጀምሮ
          በየትውልዱ የተለያዩ እምነት መንገዶችን ተዘርግቶ በቀን በተስፋፋ ሕይወት እየጸናች መጥታ ነው።
        </p>
        <p>
          በመጀመሪያ የተቋቋመችው ቤት በተወላጅ አገር መካከል የተቀመጠ ትንሽ የፀሎት ቤት ነበር። በዚያን ጊዜ የአካባቢው ሕዝብ
          በአንድነት ተሰብስቦ በልዩ የእምነት ጉባኤዎች ይሰበሰብ ነበር።
        </p>
        <p>
          በዓመታት ሂደት ውስጥ ቤተክርስቲያናችን በድጋፍ፣ በመስጠት፣ በትውልድ መቀጠል፣ በታማኝ አገልግሎት የተሰራጨችና
          የተዳበረች ማሕበረ ቅዱሳን ሆኗል።
        </p>
        <p>
          ዛሬ በጥሩ መዋቅር የተቀነባበረ የእምነት ቤት፣ የወጣቶች አገልግሎት፣ የጸሎት ትዕዛዝ፣ የመዝሙር መዘምራን፣ እና
          በተለያዩ መስፈርቶች የሚደረጉ መርሃ ግብሮች ያሉት የተዋቀረ የማህበረ ቅዱሳን ማብቂያ ነው።
        </p>
        <p>
          ቤተክርስቲያናችን የሚያምነው፦ "በእርሱ ላይ የተመሰረቱ ገና ይበዛሉ፤ በቀላሉ ይነሳሉ፤ ዘመናቸውም በጸጋ ይሞላ።"
        </p>
        <p>
          የእኛ ታሪክ የእምነት ታሪክ ነው፣ የሕይወት መቀጠር ነው፣ የትውልድ እምነት መውሰድ ነው፣ እና በእግዚአብሔር ቸርነት
          የማይታቋም ትስስር ነው።
        </p>

        <CrossDivider />

        <div className="card mission-card">
          <span className="eyebrow">ተልዕኮ</span>
          <h2>የቤተክርስቲያኑ ተልዕኮ</h2>
          <p>
            ቤተክርስቲያናችን በመንፈስ ቅዱስ መምሪያ የመስቀል ብርሃንን ለማብራት፣ የሰላምና የፍቅር መንፈስን ለማዳበር፣
            በእውነት የተመሠረተ እምነት ለማስተማር ትጋት ታደርጋለች።
          </p>
        </div>

        <div className="gallery">
          <img
            src="https://www.shutterstock.com/image-photo/axum-ethiopia-march-2014-people-260nw-1474532402.jpg"
            alt="Church gathering"
          />
          <img
            src="https://tse4.mm.bing.net/th/id/OIP.JgeIHTON_39-tF2UWOxYZQHaE8?cb=ucfimg2&pid=ImgDet&ucfimg=1&w=191&h=127&c=7&o=7&rm=3"
            alt="Church event"
          />
          <img
            src="https://tse2.mm.bing.net/th/id/OIP.PkTAyhwaG2bRc2W2k2VRNQHaFj?cb=ucfimg2&pid=ImgDet&ucfimg=1&w=191&h=143&c=7&o=7&rm=3"
            alt="Congregation"
          />
        </div>
      </main>
    </div>
  );
}

export default About;