
import React from "react";


function Bookingp() {
  const items = [
    {
      title: "Book Your Ticket",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnuRKG4QNniE_dqnOCTURPDcSiHK7xZDPskPaanp4Ccg&s=10"
    },
    {
      title: "Explore Movies",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoSpB54iaaY3a8yZStpZ4F_YsxgN84Nc2c0DxL_vjIFQ&s=10"
    },
    {
      title: "Choose Your Seat",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwd585VLDSnzdyl5qPnxZNxKGcNG7cOw1ku1jw5fQH0Q&s=10"
    },
    {
      title: "Book Now",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvQvR2HyxjFxJhJQc0dkfkHL0yGcT1nokkC6nRTMI-5Q&s=10"
    }
  ];

  return (
    <div className="booking-page">
      <h1>Book Your Movie</h1>
      <p>Enjoy your favourite movies with Lupin Cinema.</p>

      <div className="booking-container">
        {items.map((item, index) => (
          <div className="booking-card" key={index}>
            <img src={item.image} alt={item.title} />
            <h3>{item.title}</h3>
            <button>Learn More</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Bookingp;
