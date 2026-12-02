
import React from "react";


function TvShowsp() {
  const shows = [
    { name: "Action Series", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvX3AQfw59bxFHq1C_Syp1IH6IuejFfJWk-Me5aSvp8w&s=10" },
    { name: "Drama Series", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9ZE8pqO3ck196jSFJlc-xGDIMsy8YZp6jaRLQG0wpyA&s=10" },
    { name: "Comedy Shows", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8JB9aHTqZmzj76NbWzN-bQLW_Weh4c8LS9TbXNbWRuw&s=10" },
    { name: "Thriller Series", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrpUw0wFjGz1uMp5CiwQ5ZXv3xicvGaWZ5v_Wiu2Qy_A&s=10" }
  ];

  return (
    <div className="tv-page">
      <h1>TV Shows</h1>
      <p>Discover exciting shows and endless entertainment.</p>

      <div className="tv-container">
        {shows.map((show, index) => (
          <div className="tv-card" key={index}>
            <img src={show.image} alt={show.name} />
            <h3>{show.name}</h3>
            <button>Watch Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TvShowsp;
