import React from 'react';

function Register() {
  return (
    <div>
      <main>
        <span className="eyebrow">ተመዝገቡ</span>
        <h1>ለአገልግሎት ይመዝገቡ</h1>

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
            <label htmlFor="courses">ምን መማር ይፈልጋሉ?</label>
            <select id="courses" multiple>
              <option>በገና</option>
              <option>መዝሙር</option>
              <option>አብነት</option>
              <option>ሃይማኖታዊ ትምህርት</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="startDate">መጀመሪያ ቀን</label>
            <input type="date" id="startDate" name="startDate" required />
          </div>

          <div className="field field--full">
            <label htmlFor="days">የተፈለገ ቀን ይምረጡ</label>
            <select id="days" multiple>
              <option>ሰኞ</option>
              <option>ማክሰኞ</option>
              <option>እሮብ</option>
              <option>ሐሙስ</option>
              <option>ዓርብ</option>
              <option>ቅዳሜ</option>
              <option>እሁድ</option>
            </select>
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

export default Register;