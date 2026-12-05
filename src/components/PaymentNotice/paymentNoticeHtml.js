const paymentNoticeHtml = `
  <section
    aria-label="Important announcement"
    style="
      background: #fff3f3;
      border: 2px solid #d71920;
      border-left: 8px solid #d71920;
      border-radius: 8px;
      padding: 24px;
      margin: 0 auto 30px;
      width: 100%;
      box-sizing: border-box;
      font-family: inherit;
      color: #222;
    "
  >
    <h2 style="
      color: #d71920;
      font-size: 26px;
      font-weight: 800;
      text-align: center;
      margin: 0 0 18px;
    ">
      IMPORTANT ANNOUNCEMENT
    </h2>

    <div style="
      color: #b91019;
      font-size: clamp(22px, 2vw, 28px);
      font-weight: 800;
      line-height: 1.4;
      text-align: center;
      margin-bottom: 20px;
    ">
      COMPLETE AND SUBMIT YOUR HOMEWORK
      BEFORE TAKING ANY QUIZ.
    </div>

    <p style="font-size: 17px; line-height: 1.6;">
      Work-Learn is a self-paced learning program designed
      to help you develop real programming skills.
    </p>

    <p style="font-size: 18px; font-weight: 700;">
      Follow these steps for each topic:
    </p>

    <ol style="
      padding-left: 28px;
      font-size: 17px;
      line-height: 1.9;
      list-style-type: decimal;
    ">
      <li>Review the learning materials.</li>
      <li>Complete all required homework assignments.</li>
      <li>Submit your homework using the provided links.</li>
      <li>Complete the corresponding quiz.</li>
    </ol>

    <div style="
      border-top: 1px solid #e5b5b5;
      margin-top: 20px;
      padding-top: 20px;
      color: #b91019;
      font-size: clamp(20px, 2vw, 26px);
      font-weight: 800;
      line-height: 1.4;
      text-align: center;
    ">
      ONLY COMPLETED QUIZZES AND FULLY COMPLETED
      AND SUBMITTED HOMEWORK COUNT TOWARD
      COURSEWORK PAYMENTS.
    </div>

    <p style="
      font-size: 17px;
      font-weight: 600;
      text-align: center;
      margin-top: 18px;
    ">
      Do not skip your homework and go directly to the quizzes.
    </p>

    <p style="font-size: 16px; text-align: center;">
      Content Mastery tasks require at least 80% correctness.
    </p>
  </section>
`;

export default paymentNoticeHtml;
