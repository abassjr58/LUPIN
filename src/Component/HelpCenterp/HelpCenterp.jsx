
import React from "react";

import {
  Ticket, CreditCard, RefreshCcw,
  Film, Headset
} from "lucide-react";

const HelpCenterp = () => {
  const helpItems = [
    {
      icon: <Ticket />,
      title: "Booking Help",
      text: "Learn how to book your movie tickets."
    },
    {
      icon: <CreditCard />,
      title: "Payment Issues",
      text: "Get help with payment problems."
    },
    {
      icon: <RefreshCcw />,
      title: "Tickets & Refunds",
      text: "Find information about tickets and refunds."
    },
    {
      icon: <Film />,
      title: "Movie Information",
      text: "Check movie details and showtimes."
    }
  ];

  return (
    <div className="help-page">
      <section className="help-hero">
        <h1>Help Center</h1>
        <p>How can we help you today?</p>
        <input
          type="text"
          placeholder="Search for help..."
        />
      </section>

      <section className="help-content">
        <h2>How Can We Help You?</h2>
        <p>Find answers and get support for your
          Lupin Cinema experience.</p>

        <div className="help-grid">
          {helpItems.map((item, index) => (
            <div className="help-card" key={index}>
              <div className="help-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="faq">
        <h2>Frequently Asked Questions</h2>
        <details>
          <summary>How do I book a ticket?</summary>
          <p>Select a movie, choose a showtime
            and complete your booking.</p>
        </details>
        <details>
          <summary>Can I cancel my booking?</summary>
          <p>Contact our support team for assistance.</p>
        </details>
        <details>
          <summary>What if my payment fails?</summary>
          <p>Check your payment details or contact support.</p>
        </details>
      </section>

      <section className="help-contact">
        <Headset size={40} />
        <h2>Still Need Help?</h2>
        <p>Our support team is ready to assist you.</p>
        <button>Contact Support</button>
      </section>
    </div>
  );
};

export default HelpCenterp;
