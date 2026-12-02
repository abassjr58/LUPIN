import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import {
  FaTicketAlt,
  FaChair,
  FaPlay,
  FaUtensils,
  FaCrown,
  FaHeadset
} from 'react-icons/fa';


const WhatWeOffer = () => {
  return (
    <section className="offer-section">
      <Container fluid>

        {/* Section Heading */}
        <div className="offer-heading text-center">
          <h2>
            What We <span>Offer</span>
          </h2>

          <p>
            At Lupin Cinema, we offer a variety of services
            designed to make your movie experience enjoyable,
            comfortable and convenient. Explore what we have
            prepared for you.
          </p>
        </div>

        {/* Service Cards */}
        <Row className="g-4">

          {/* Card 1 */}
          <Col lg={4} md={6}>
            <div className="offer-card">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9Q57dz-eUQuWFsDAtlLlmWjxDwEKbaBPMR58pvlzDbQ&s=10" alt="Online ticket booking" />

              <div className="offer-content">
                <FaTicketAlt className="offer-icon" />
                <h4>01. Online Ticket Booking</h4>

                <p>
                  Book your movie tickets easily from anywhere.
                  Select your favourite movie and reserve your
                  seat without stress.
                </p>

                <button>Learn More →</button>
              </div>
            </div>
          </Col>

          {/* Card 2 */}
          <Col lg={4} md={6}>
            <div className="offer-card">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKt-4uxvrKBqOnHOlXAL4n1zXJSoY1mio8HyFX9jPvcw&s=10" alt="Comfortable cinema seating" />

              <div className="offer-content">
                <FaChair className="offer-icon" />
                <h4>02. Comfortable Seating</h4>

                <p>
                  Relax and enjoy your favourite movies in
                  our comfortable and welcoming cinema
                  environment.
                </p>

                <button>Learn More →</button>
              </div>
            </div>
          </Col>

          {/* Card 3 */}
          <Col lg={4} md={6}>
            <div className="offer-card">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdpPSyX7zd2ERWOW3BBTinmtgYLrvNhiP7iNmIuo4fLg&s=10" alt="Premium movie experience" />

              <div className="offer-content">
                <FaPlay className="offer-icon" />
                <h4>03. Premium Movie Experience</h4>

                <p>
                  Enjoy exciting entertainment with impressive
                  visuals and quality sound.
                </p>

                <button>Learn More →</button>
              </div>
            </div>
          </Col>

          {/* Card 4 */}
          <Col lg={4} md={6}>
            <div className="offer-card">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmzlzybeFQtPVQQFK9JZwoZv05IubYOEuCEQPa-sYL1A&s=10" alt="Cinema food and refreshments" />

              <div className="offer-content">
                <FaUtensils className="offer-icon" />
                <h4>04. Food and Refreshments</h4>

                <p>
                  Make your movie moments better with delicious
                  popcorn, refreshing drinks and tasty snacks.
                </p>

                <button>Learn More →</button>
              </div>
            </div>
          </Col>

          {/* Card 5 */}
          <Col lg={4} md={6}>
            <div className="offer-card">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl660Z32gpWgZr2CgI4vDsuIhQoA1Nit8WJlXO36IVwQ&s=10" alt="VIP cinema experience" />

              <div className="offer-content">
                <FaCrown className="offer-icon" />
                <h4>05. VIP Cinema Experience</h4>

                <p>
                  Enjoy an upgraded movie experience with
                  premium seating and extra comfort.
                </p>

                <button>Learn More →</button>
              </div>
            </div>
          </Col>

          {/* Card 6 */}
          <Col lg={4} md={6}>
            <div className="offer-card">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReiNQTA01CIuZjrWPfpFUtmYedbtfGCkfcXPP3yAGTNA&s=10" alt="Customer support" />

              <div className="offer-content">
                <FaHeadset className="offer-icon" />
                <h4>06. Customer Support</h4>

                <p>
                  We are ready to assist with booking enquiries,
                  movie information and customer concerns.
                </p>

                <button>Learn More →</button>
              </div>
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default WhatWeOffer;
