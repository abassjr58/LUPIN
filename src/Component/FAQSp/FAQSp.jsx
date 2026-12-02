
import React from "react";


function FAQSp() {
  return (
    <div className="faq-page">
      <h1>Frequently Asked Questions</h1>
      <p>Find answers to your questions.</p>

      <div className="faq-container">
        <details>
          <summary>How can I book a movie ticket?</summary>
          <p>Select a movie, choose a showtime and book.</p>
        </details>

        <details>
          <summary>Can I cancel my booking?</summary>
          <p>Contact our support team for assistance.</p>
        </details>

        <details>
          <summary>How can I make payment?</summary>
          <p>You can pay using available payment methods.</p>
        </details>

        <details>
          <summary>Where can I find showtimes?</summary>
          <p>Visit our Movies page to view showtimes.</p>
        </details>
      </div>
    </div>
  );
}

export default FAQSp;
