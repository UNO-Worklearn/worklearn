const paymentNoticeHtml = `
<section
  aria-label="Homework and quiz requirements"
  style="
    background: #ffffff;
    border: 1px solid #dedede;
    border-top: 5px solid #d71920;
    border-radius: 10px;
    padding: clamp(18px, 3vw, 28px);
    margin: 0 auto 30px;
    width: 100%;
    box-sizing: border-box;
    box-shadow: 0 3px 12px rgba(0,0,0,0.05);
    color: #222222;
  "
>
  <div style="
    color: #d71920;
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 1.2px;
    margin-bottom: 10px;
  ">
    IMPORTANT ANNOUNCEMENT
  </div>

  <h2 style="
    color: #171717;
    font-size: clamp(23px, 3vw, 30px);
    font-weight: 700;
    line-height: 1.3;
    margin: 0 0 12px;
  ">
    Homework &amp; Quiz Requirements
  </h2>

  <div style="
    color: #333333;
    font-size: 17px;
    font-weight: 600;
    line-height: 1.5;
    margin-bottom: 20px;
  ">
    Complete and submit all required homework before
    taking the corresponding quiz.
  </div>

  <div style="
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 12px;
    margin-bottom: 20px;
  ">
    <div style="
      background: #f5f5f5;
      border-radius: 8px;
      padding: 16px;
    ">
      <div style="color:#d71920;font-size:14px;font-weight:800;">
        STEP 01
      </div>
      <div style="font-size:19px;font-weight:700;margin:5px 0;">
        Learn
      </div>
      <div style="font-size:15px;color:#444;">
        Review the learning materials.
      </div>
    </div>

    <div style="
      background: #f5f5f5;
      border-radius: 8px;
      padding: 16px;
    ">
      <div style="color:#d71920;font-size:14px;font-weight:800;">
        STEP 02
      </div>
      <div style="font-size:19px;font-weight:700;margin:5px 0;">
        Submit
      </div>
      <div style="font-size:15px;color:#444;">
        Complete and submit your homework.
      </div>
    </div>

    <div style="
      background: #f5f5f5;
      border-radius: 8px;
      padding: 16px;
    ">
      <div style="color:#d71920;font-size:14px;font-weight:800;">
        STEP 03
      </div>
      <div style="font-size:19px;font-weight:700;margin:5px 0;">
        Quiz
      </div>
      <div style="font-size:15px;color:#444;">
        Complete the corresponding quiz.
      </div>
    </div>
  </div>

  <div style="
    border-top: 1px solid #dedede;
    padding-top: 18px;
  ">
    <div style="
      font-size: 17px;
      font-weight: 800;
      color: #d71920;
      margin-bottom: 8px;
    ">
      Payment eligibility
    </div>

    <div style="
      font-size: 17px;
      line-height: 1.5;
      font-weight: 700;
      color: #222222;
    ">
      Only completed quizzes and fully completed and submitted
      homework count toward coursework payments.
    </div>

    <div style="
      font-size: 14px;
      color: #555555;
      margin-top: 10px;
      line-height: 1.5;
    ">
      Content Mastery tasks require at least 80% correctness.
    </div>
  </div>
</section>
`;

export default paymentNoticeHtml;
