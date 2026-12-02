import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

function Contactoo() {
  return (
    <section className="contact-section">
      <Container>
        <div className="contact-heading text-center">
          <h2>Contact <span>Us</span></h2>
          <p>
            Have questions about movies or bookings?
            Get in touch with us today!
          </p>
        </div>

        <Row className="g-4">
          <Col md={5}>
            <div className="contact-info">
              <h3>Get In Touch</h3>

              <p><FaMapMarkerAlt /> Our Cinema Address</p>
              <p><FaPhone /> +234 809 0787 877</p>
              <p><FaEnvelope /> info@lupincinema.com</p>
            </div>
          </Col>

          <Col md={7}>
            <div className="contact-form">
              <h3>Send Us a Message</h3>

              <Form>
                <Form.Control
                  type="text"
                  placeholder="Your Name"
                  className="mb-3"
                />

                <Form.Control
                  type="email"
                  placeholder="Your Email"
                  className="mb-3"
                />

                <Form.Control
                  as="textarea"
                  rows={4}
                  placeholder="Your Message"
                  className="mb-3"
                />

                <Button type="submit">Send Message</Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Contactoo;