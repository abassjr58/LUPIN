
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaCheckCircle } from 'react-icons/fa';

const WhyChooseUs = () => {
  return (
    <section className="why-section">
      <Container fluid>
        <Row className="align-items-center">

          {/* Left Side - Content */}
          <Col lg={6} md={12}>
            <div className="why-content">

              <h2>
                Why We Are Your <br />
                <span>Best Entertainment Choice</span>
              </h2>

              <p>
                At Lupin Cinema, customer satisfaction is at the
                heart of everything we do. We believe watching a
                movie should be more than just sitting in front
                of a screen. It should be an exciting experience
                filled with comfort, entertainment and
                unforgettable memories.
              </p>

              {/* Reasons */}
              <div className="why-list">

                <div className="why-item">
                  <FaCheckCircle />
                  <span>Easy Booking</span>
                </div>

                <div className="why-item">
                  <FaCheckCircle />
                  <span>Quality Entertainment</span>
                </div>

                <div className="why-item">
                  <FaCheckCircle />
                  <span>Comfortable Environment</span>
                </div>

                <div className="why-item">
                  <FaCheckCircle />
                  <span>Friendly Customer Care</span>
                </div>

                <div className="why-item">
                  <FaCheckCircle />
                  <span>Great Movie Experience</span>
                </div>

              </div>

              <button className="why-btn">
                Learn More →
              </button>

            </div>
          </Col>

          {/* Right Side - Image */}
          <Col lg={6} md={12}>
            <div className="why-image">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST8olfX3fUqikNRx7C-jtcD1u0EyP2q6V93aAqiJnDWA&s=10"
                alt="Lupin Cinema auditorium"
              />
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default WhyChooseUs;
