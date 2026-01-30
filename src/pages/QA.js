
import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../App.css';

function QA() {
 const[isOpen1,setIsOpen1]=useState(false);
 const[isOpen2,setIsOpen2]=useState(false);
 const[isOpen3,setIsOpen3]=useState(false);
 const[isOpen4,setIsOpen4]=useState(false);

  return (
    
    <div>
     
    <div className='qa'>
      
      <main>
        <h1>በተደጋጋሚ የሚነሱ ጥያቄዎች</h1>
        <div>
          <h3>እግዚአብሔር ማነው? <span onClick={()=>setIsOpen1(!isOpen1)}>{isOpen1? "-":"+"}</span></h3>
          {isOpen1 && (<p >እግዚአብሔር የሁሉም ፍጥረት ፈጣሪ ነው፤ ሁሉን በፍቅር የሚመራ እና የሚጠብቅ ነው።</p>)}
          
        </div>
        
        <div>
          <h3>ኢየሱስ ክርስቶስ ማነው? <span onClick={()=>setIsOpen2(!isOpen2)}>{isOpen2?"-":"+"}</span></h3>
          {isOpen2 && (<p>ኢየሱስ ክርስቶስ እግዚአብሔር ልጅ ናቸው፤ በሰው ልጅ ሆነው በዓለም ዘንድ የተላከ መልእክት እና የኀጥያት ድርሻ ናቸው።</p>)}
          
        </div>
        
        <div>
          <h3>ክርስትና ምን ያህል ነው? <span onClick={()=>setIsOpen3(!isOpen3)}>{isOpen3?"-":"+"}</span></h3>
          {isOpen3 && (<p>ክርስትና የእግዚአብሔርን ፍቅር በመቀበል እና ኢየሱስን በመከተል የሰው ነፍስን ለማሳደግ የሚመራ መንገድ ነው።</p>)}
          
        </div>
        
        <div>
          <h3>መዝሙር ምንድን ነው? <span onClick={()=>setIsOpen4(!isOpen4)}>{isOpen4?"-":"+"}</span></h3>
          {isOpen4 && (<p>መዝሙር ለእግዚአብሔር ምስጋና ማቅረብና የመንፈስ ማነጽ መንገድ ነው። በቤተክርስቲያን እና በቤተሰቦች የሚዘምር ነው።</p>)}
          
        </div>
      </main>
      <hr />
    
    </div>
   
    </div>
  );
}

export default QA;