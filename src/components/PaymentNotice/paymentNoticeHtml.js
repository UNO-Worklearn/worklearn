const icon = (paths, color = "#333333", size = 30) => `
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="${size}"
    height="${size}"
    viewBox="0 0 24 24"
    fill="none"
    stroke="${color}"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    style="display:block; flex-shrink:0;"
  >
    ${paths}
  </svg>
`;

const megaphone = icon(`
  <path d="m3 11 19-9-5 20-6-9-8-2z"/>
  <path d="M11 13 22 2"/>
`, "#d71920", 28);

const book = icon(`
  <path d="M12 7v14"/>
  <path d="M3 18V3h4a5 5 0 0 1 5 5"/>
  <path d="M21 18V3h-4a5 5 0 0 0-5 5"/>
  <path d="M3 18h4a5 5 0 0 1 5 3
           5 5 0 0 1 5-3h4"/>
`);

const homework = icon(`
  <path d="M14 2H6a2 2 0 0 0-2 2v16
           a2 2 0 0 0 2 2h12
           a2 2 0 0 0 2-2V8z"/>
  <path d="M14 2v6h6"/>
  <path d="m8 15 3 3 5-6"/>
`);

const quiz = icon(`
  <rect x="5" y="4" width="14" height="18" rx="2"/>
  <rect x="9" y="2" width="6" height="4" rx="1"
        fill="#ffffff"/>
  <path d="m9 14 2 2 4-5"/>
`);

const arrow = icon(`
  <path d="M5 12h14"/>
  <path d="m12 5 7 7-7 7"/>
`, "#999999", 22);

const step = (image, label) => `
  <div style="
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    text-align:center;
    gap:8px;
    flex:1;
    min-width:0;
  ">
    ${image}
    <div style="
      font-size:15px;
      font-weight:600;
      line-height:1.4;
      color:#222222;
    ">
      ${label}
    </div>
  </div>
`;

const paymentNoticeHtml = `
<section
  aria-label="Homework and quiz requirements"
  style="
    background:#ffffff;
    border:1px solid #dedede;
    border-radius:8px;
    padding:clamp(16px, 2.5vw, 24px);
    margin:0 auto 24px;
    width:100%;
    box-sizing:border-box;
    text-align:left;
    font-family:inherit;
    box-shadow:0 2px 6px rgba(0,0,0,0.04);
  "
>
  <div style="
    display:flex;
    align-items:center;
    gap:12px;
    margin-bottom:12px;
  ">
    ${megaphone}

    <h2 style="
      color:#171717;
      font-size:clamp(20px, 2.5vw, 24px);
      font-weight:700;
      line-height:1.3;
      margin:0;
    ">
      Important: Homework &amp; Quizzes
    </h2>
  </div>

  <div style="
    color:#222222;
    font-size:16px;
    font-weight:600;
    line-height:1.6;
  ">
    You must complete and submit your required homework
    before taking the corresponding quiz.
  </div>

  <div style="
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:10px;
    padding:22px 0;
  ">
    ${step(book, "Learn")}
    ${arrow}
    ${step(homework, "Submit Homework")}
    ${arrow}
    ${step(quiz, "Take Quiz")}
  </div>

  <div style="
    border-top:1px solid #dedede;
    padding-top:16px;
    color:#b91019;
    font-size:16px;
    font-weight:700;
    line-height:1.6;
  ">
    Only completed quizzes and fully completed and submitted
    homework count toward coursework payments.
  </div>

  <div style="
    color:#555555;
    font-size:14px;
    line-height:1.5;
    margin-top:8px;
  ">
    Content Mastery tasks require at least 80% correctness.
  </div>
</section>
`;

export default paymentNoticeHtml;
