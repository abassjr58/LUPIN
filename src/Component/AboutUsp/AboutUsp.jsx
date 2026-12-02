
import React from "react";


import {
  FaFilm,
  FaPlay,
  FaTicketAlt,
  FaStar,
  FaUsers,
  FaGlobe,
  FaCheckCircle,
  FaArrowRight,
  FaBullseye,
  FaEye,
  FaHeadset
} from "react-icons/fa";

const AboutUsp = () => {
  const offers = [
    {
      icon: <FaFilm />,
      title: "Amazing Movies",
      text: "Discover exciting movies across different genres, from action and adventure to comedy and drama."
    },
    {
      icon: <FaPlay />,
      title: "TV Shows",
      text: "Explore entertaining TV shows and discover stories that keep you coming back for more."
    },
    {
      icon: <FaTicketAlt />,
      title: "Easy Booking",
      text: "Enjoy a simple and convenient booking experience when reserving your movie tickets."
    },
    {
      icon: <FaHeadset />,
      title: "Customer Support",
      text: "Our support team is available to help with your questions and entertainment needs."
    }
  ];

  const reasons = [
    "Easy-to-use website",
    "Exciting movie collections",
    "Simple booking experience",
    "Different entertainment genres",
    "Updated movie information",
    "Convenient browsing experience"
  ];

  return (
    <div className="lupin-about">

      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span>ABOUT LUPIN CINEMA</span>

          <h1>
            About <strong>Us</strong>
          </h1>

          <p>
            More than a cinema. It's a world of
            entertainment, passion and unforgettable stories.
          </p>

          <a href="#story" className="about-button">
            Explore Our Story <FaArrowRight />
          </a>
        </div>
      </section>


      {/* WHO WE ARE */}
      <section className="who-we-are">

        <div className="who-image">
          <img
            src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
            alt="Lupin Cinema movie auditorium"
          />
        </div>

        <div className="who-content">
          <span className="about-label">WHO WE ARE</span>

          <h2>
            Welcome To
            <span> Lupin Cinema</span>
          </h2>

          <p>
            Lupin Cinema is your ultimate destination
            for movies, TV shows and entertainment.
            We bring you a platform where you can
            discover exciting stories and explore
            different entertainment experiences.
          </p>

          <p>
            We believe entertainment should be easy
            to discover and enjoyable for everyone.
            Our platform is designed to help visitors
            explore movies, find their favourites
            and enjoy a smooth browsing experience.
          </p>

          <a href="/movies" className="about-text-link">
            Explore Movies <FaArrowRight />
          </a>
        </div>

      </section>


      {/* OUR STORY */}
      <section className="our-story" id="story">

        <div className="story-content">
          <span className="about-label">OUR JOURNEY</span>

          <h2>
            Our <span>Story</span>
          </h2>

          <p>
            Lupin Cinema started with a simple dream:
            to make entertainment more accessible
            and enjoyable for everyone.
          </p>

          <p>
            Inspired by the power of storytelling
            and the magic of movies, we created
            a platform where people can discover
            movies, explore TV shows and enjoy
            entertainment in one convenient place.
          </p>

          <p>
            Our journey continues as we work to
            improve the entertainment experience
            through creativity, technology and
            a passion for great stories.
          </p>

          <a href="/movies" className="about-button">
            Learn More <FaArrowRight />
          </a>
        </div>

        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1440404653325-ab127d49abc1"
            alt="Movie film reel and cinema equipment"
          />
        </div>

      </section>


      {/* MISSION AND VISION */}
      <section className="mission-vision">

        <div className="about-heading">
          <span className="about-label">WHAT DRIVES US</span>
          <h2>Our Mission & Vision</h2>

          <p>
            Our purpose and ambitions guide
            everything we do at Lupin Cinema.
          </p>
        </div>

        <div className="mission-grid">

          <div className="mission-card">
            <div className="mission-icon">
              <FaBullseye />
            </div>

            <h3>Our Mission</h3>

            <p>
              To provide an exciting and convenient
              entertainment platform where movie
              lovers can discover movies, explore
              TV shows and enjoy memorable
              entertainment experiences.
            </p>
          </div>

          <div className="mission-card">
            <div className="mission-icon">
              <FaEye />
            </div>

            <h3>Our Vision</h3>

            <p>
              To become a trusted entertainment
              destination known for quality,
              innovation, accessibility and
              outstanding movie experiences.
            </p>
          </div>

        </div>
      </section>


      {/* WHAT WE OFFER */}
      <section className="what-we-offer">

        <div className="about-heading">
          <span className="about-label">OUR SERVICES</span>

          <h2>What We Offer</h2>

          <p>
            Discover everything you need
            for an exciting entertainment experience.
          </p>
        </div>

        <div className="offer-grid">

          {offers.map((offer, index) => (
            <div className="offer-card" key={index}>

              <div className="offer-icon">
                {offer.icon}
              </div>

              <h3>{offer.title}</h3>

              <p>{offer.text}</p>

            </div>
          ))}

        </div>
      </section>


      {/* WHY CHOOSE US */}
      <section className="why-choose">

        <div className="why-image">
          <img
            src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c"
            alt="Movie theatre experience"
          />
        </div>

        <div className="why-content">

          <span className="about-label">
            THE LUPIN EXPERIENCE
          </span>

          <h2>
            Why Choose
            <span> Lupin Cinema?</span>
          </h2>

          <p>
            We are committed to making your
            entertainment journey enjoyable,
            convenient and exciting.
          </p>

          <div className="reason-list">
            {reasons.map((reason, index) => (
              <div className="reason-item" key={index}>
                <FaCheckCircle />
                <span>{reason}</span>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* STATISTICS */}
      <section className="about-stats">

        <div className="stat-item">
          <FaUsers />
          <h2>1M+</h2>
          <p>Entertainment Lovers</p>
        </div>

        <div className="stat-item">
          <FaFilm />
          <h2>10K+</h2>
          <p>Movies & Shows</p>
        </div>

        <div className="stat-item">
          <FaGlobe />
          <h2>50+</h2>
          <p>Countries Reached</p>
        </div>

        <div className="stat-item">
          <FaStar />
          <h2>4.8/5</h2>
          <p>Customer Rating</p>
        </div>

      </section>


      {/* MOVIE EXPERIENCE */}
      <section className="movie-experience">

        <div className="experience-content">
          <span className="about-label">
            ENTERTAINMENT STARTS HERE
          </span>

          <h2>
            Every Story Deserves
            <span> To Be Experienced.</span>
          </h2>

          <p>
            From unforgettable movie moments
            to exciting television stories,
            Lupin Cinema brings entertainment
            closer to you.
          </p>

          <a href="/movies" className="about-button">
            Discover Movies <FaArrowRight />
          </a>
        </div>

      </section>


      {/* JOIN US */}
      <section className="join-lupin">

        <div>
          <h2>Become Part Of The Lupin Cinema Family!</h2>

          <p>
            Discover amazing entertainment,
            explore exciting stories and enjoy
            every moment with us.
          </p>
        </div>

        <a href="/contact">
          Get Started <FaArrowRight />
        </a>

      </section>

    </div>
  );
};

export default AboutUsp;
