import React from "react";
import paymentNoticeHtml from "./paymentNoticeHtml";

function PaymentNotice() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: paymentNoticeHtml }}
    />
  );
}

export default PaymentNotice;
