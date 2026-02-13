import React from 'react';


function Service() {
  return (
    <div>

      <main>
        <h1>አገልግሎት መዝግብ</h1>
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
          
          <label>ምን አገልግሎት መቀበል ይፈልጋሉ?</label>
          <select multiple>
            <optgroup label='የግል ምክር'>
              <option value='aba_gebrekidan'>አባ ገብረኪዳን</option>
              <option value='aba_yakob'>አባ ያኮብ</option>
              <option value='aba_amha'>አባ አምሃ</option>
            </optgroup>
            
            <optgroup label='የጋብቻ መንፈሳዊ አማካይነት'>
              <option value='aba_gebrekidan'>አባ ገብረኪዳን</option>
              <option value='aba_yakob'>አባ ያኮብ</option>
              <option value='aba_amha'>አባ አምሃ</option>
            </optgroup>
            
            <optgroup label='ንስሃ'>
              <option value='aba_gebrekidan'>አባ ገብረኪዳን</option>
              <option value='aba_yakob'>አባ ያኮብ</option>
              <option value='aba_amha'>አባ አምሃ</option>
            </optgroup>
          </select>
          <br />
          
          <label>ቀን ይምረጡ</label>
          <input type='date' name='chooseDate' required/>
          <br />
          
          <input type='submit' value='Submit' />
          <input type='reset' value=' Reset' />
        </form>
      </main>
      <hr />
 
    </div>
  );
}

export default Service;