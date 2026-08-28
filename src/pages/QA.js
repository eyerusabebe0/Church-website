import React, { useState } from 'react';

const QUESTIONS = [
  {
    q: 'እግዚአብሔር ማነው?',
    a: 'እግዚአብሔር የሁሉም ፍጥረት ፈጣሪ ነው፤ ሁሉን በፍቅር የሚመራ እና የሚጠብቅ ነው።',
  },
  {
    q: 'ኢየሱስ ክርስቶስ ማነው?',
    a: 'ኢየሱስ ክርስቶስ እግዚአብሔር ልጅ ናቸው፤ በሰው ልጅ ሆነው በዓለም ዘንድ የተላከ መልእክት እና የኀጥያት ድርሻ ናቸው።',
  },
  {
    q: 'ክርስትና ምን ያህል ነው?',
    a: 'ክርስትና የእግዚአብሔርን ፍቅር በመቀበል እና ኢየሱስን በመከተል የሰው ነፍስን ለማሳደግ የሚመራ መንገድ ነው።',
  },
  {
    q: 'መዝሙር ምንድን ነው?',
    a: 'መዝሙር ለእግዚአብሔር ምስጋና ማቅረብና የመንፈስ ማነጽ መንገድ ነው። በቤተክርስቲያን እና በቤተሰቦች የሚዘምር ነው።',
  },
];

function QA() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <div>
      <main>
        <span className="eyebrow">ጥያቄና መልስ</span>
        <h1>በተደጋጋሚ የሚነሱ ጥያቄዎች</h1>

        <div className="qa-list">
          {QUESTIONS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div className={`qa-item ${isOpen ? 'qa-item--open' : ''}`} key={item.q}>
                <button
                  type="button"
                  className="qa-item__question"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                >
                  <h3>{item.q}</h3>
                  <span className="qa-item__toggle" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && <p className="qa-item__answer">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default QA;