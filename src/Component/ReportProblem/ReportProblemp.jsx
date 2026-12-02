
import React from "react";



function ReportProblemp() {
  return (
    <div className="report-page">
      <h1>Report a Problem</h1>
      <p>Tell us about the issue you are experiencing.</p>

      <form className="report-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <select defaultValue="">
          <option value="" disabled>Select Problem</option>
          <option>Booking Issue</option>
          <option>Payment Issue</option>
          <option>Ticket Issue</option>
          <option>Other</option>
        </select>
        <textarea placeholder="Describe your problem..." />
        <button type="submit">Submit Report</button>
      </form>
    </div>
  );
}

export default ReportProblemp;
