import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function Register() {
  return (
    <div>
   
      <main>
        <h1>ለአገልግሎት ይመዝገቡ</h1>
        <form method='post'>
          <label>ሙሉ ስም</label>
          <input type='text' name='fullName' placeholder='ሙሉ ስምዎን ያስገቡ' required/>
          <br />
          
          <label>ፆታ</label>
          <input type='radio' name='sex' value='F' id='female' required/>
          <label htmlFor='female'>ሴት</label>
          <input type='radio' name='sex' value='M' id='male' required/>
          <label htmlFor='male'>ወንድ</label>
          <br />
          
          <label>ዕድሜ</label>
          <input type='number' name='age' required/>
          <br />
          
          <label>ስልክ ቁጥር</label>
          <input type='tel' name='phoneNumber' required/>
          <br />
          
          <label>ኢሜይል</label>
          <input type='email' name='email' required/>
          <br />
          
          <label>ምን መማር ይፈልጋሉ?</label>
          <select multiple>
            <option>በገና</option>
            <option>መዝሙር</option>
            <option>አብነት</option>
            <option>ሃይማኖታዊ ትምህርት</option>
          </select>
          <br />
          
          <label>መጀመሪያ ቀን</label>
          <input type='date' name='startDate' required/>
          <br />
          
          <label>የተፈለገ ቀን ይምረጡ</label>
          <select multiple>
            <option>ሰኞ</option>
            <option>ማክሰኞ</option>
            <option>እሮብ</option>
            <option>ሐሙስ</option>
            <option>ዓርብ</option>
            <option>ቅዳሜ</option>
            <option>እሁድ</option>
          </select>
          <br />
          
          <input type='submit' value='Submit' />
          <input type='reset' value='Reset' />
        </form>
      </main>
      <hr />
   
    </div>
  );
}

export default Register;