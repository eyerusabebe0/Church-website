import React from 'react';

import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>

      <main>
        <h1>ወደ ቤተክርስቲያናችን በሰላም መጡ</h1>

        <img 
          src='https://www.reviewofreligions.org/wp-content/uploads/2022/11/shutterstock_1478842007-1024x683.jpg'
          alt='church'
        />

        <blockquote>
          "ወደ እግዚአብሔር ቤት እንሄድ ባሉኝ ጊዜ ደስ ይበለኝ ነበር።" — መዝሙረ ዳዊት 122፡1
        </blockquote>

        <p>ይህ ድረ-ገጽ ቤተክርስቲያናችንን በቀላልና በግልጽ መልኩ ለመዳሰስ የተዘጋጀ ነው።</p>

        <div>
          <Link to='#'>መጽሐፍ ቅዱስ</Link>
          <Link to='#'>ውዳሴ ማርያም</Link>
        </div>
      </main>
  
    </div>
  );
}

export default Home;
