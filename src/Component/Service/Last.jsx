
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaTicketAlt } from 'react-icons/fa';


const Last = () => {
  return (
    <section className="cta-section">
      <Container fluid>
        <Row className="align-items-center">

          <Col lg={8} md={8}>
            <h2>
              Your Next Movie Experience
              <span> Starts Here!</span>
            </h2>

            <p>
              Don't miss out on the excitement. Explore our
              latest movies, check showtimes and book your
              tickets today. Your perfect entertainment
              experience is waiting for you at Lupin Cinema.
            </p>
          </Col>

          <Col lg={4} md={4} className="text-center">
            <a href="/movies" className="cta-btn">
              <FaTicketAlt /> Explore Movies →
            </a>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default Last;
