
import React from "react";


function Bookingp() {
  const items = [
    {
      title: "Book Your Ticket",
      image: "https://media.gettyimages.com/id/2244102555/photo/buying-movie-tickets.jpg?s=612x612&w=gi&k=20&c=oGBsCGOAKLMnsEvTCSATgw0s7Duuz-_rOPWLPEHUiYU="
    },
    {
      title: "Explore Movies",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK1htv3PoMyhnOxfOnGyolhznO0B4xDn-MDc2oU83aVwQ5jl3iU3O3BY40&s=10"
    },
    {
      title: "Choose Your Seat",
      image: "https://media.istockphoto.com/id/1406531590/photo/red-cinema-seats-and-cola-popcorn-and-glasses-in-empty-theater-cinema-movie-theater-concept.jpg?s=612x612&w=0&k=20&c=UJ0Fw0odL6etS3f1obe11kRWfIoMBqGJ8E1jpXZHfdE="
    },
    {
      title: "Book Now",
      image: "https://media.gettyimages.com/id/1936997329/photo/happy-couple-buying-movie-tickets-in-theatre.jpg?s=612x612&w=gi&k=20&c=ncocRqNmdLrcZoQi66gMUdtJ7N6gBQDJvHbjnAbe_R4="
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
