import React from 'react';

function Service() {
  return (
    <div>
      <main>
        <span className="eyebrow">አገልግሎት</span>
        <h1>አገልግሎት መዝግብ</h1>

        <form method="post" className="church-form">
          <div className="field field--full">
            <label htmlFor="fullName">ሙሉ ስም</label>
            <input type="text" id="fullName" name="fullName" placeholder="ሙሉ ስምዎን ያስገቡ" required />
          </div>

          <div className="field field--full">
            <label>ፆታ</label>
            <div className="radio-group">
              <label htmlFor="female">
                <input type="radio" name="sex" value="F" id="female" required />
                ሴት
              </label>
              <label htmlFor="male">
                <input type="radio" name="sex" value="M" id="male" required />
                ወንድ
              </label>
            </div>
          </div>

          <div className="field">
            <label htmlFor="age">ዕድሜ</label>
            <input type="number" id="age" name="age" required />
          </div>

          <div className="field">
            <label htmlFor="phoneNumber">ስልክ ቁጥር</label>
            <input type="tel" id="phoneNumber" name="phoneNumber" required />
          </div>

          <div className="field field--full">
            <label htmlFor="email">ኢሜይል</label>
            <input type="email" id="email" name="email" required />
          </div>

          <div className="field field--full">
            <label htmlFor="serviceType">ምን አገልግሎት መቀበል ይፈልጋሉ?</label>
            <select id="serviceType" multiple>
              <optgroup label="የግል ምክር">
                <option value="aba_gebrekidan">አባ ገብረኪዳን</option>
                <option value="aba_yakob">አባ ያኮብ</option>
                <option value="aba_amha">አባ አምሃ</option>
              </optgroup>
              <optgroup label="የጋብቻ መንፈሳዊ አማካይነት">
                <option value="aba_gebrekidan">አባ ገብረኪዳን</option>
                <option value="aba_yakob">አባ ያኮብ</option>
                <option value="aba_amha">አባ አምሃ</option>
              </optgroup>
              <optgroup label="ንስሃ">
                <option value="aba_gebrekidan">አባ ገብረኪዳን</option>
                <option value="aba_yakob">አባ ያኮብ</option>
                <option value="aba_amha">አባ አምሃ</option>
              </optgroup>
            </select>
          </div>

          <div className="field field--full">
            <label htmlFor="chooseDate">ቀን ይምረጡ</label>
            <input type="date" id="chooseDate" name="chooseDate" required />
          </div>

          <div className="form-actions">
            <input type="submit" value="Submit" />
            <input type="reset" value="Reset" />
          </div>
        </form>
      </main>
    </div>
  );
}

export default Service;