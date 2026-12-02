
import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';


function NowShowingp() {
  const movies = [
    {
      name: 'Avengers: Endgame',
      genre: 'Action / Adventure',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwMid6lUJ-qXrx2pVXCnucX57DKZjRlq77ULpZyi-4QQ&s=10'
    },
    {
      name: 'Spider-Man',
      genre: 'Action / Sci-Fi',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlOM2xioC7GlLd1-p8XXARs5WSkAlGHLsP8gWk9Giuqw&s=10'
    },
    {
      name: 'Black Panther',
      genre: 'Action / Drama',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF_rQCY2cpr0Aba_KYEbWuBVOj0xBjBVDDkOkdVbpMLQ&s=10'
    }
  ];

  return (
    <section className="now-showing">
      <Container>
        <div className="text-center mb-5 ">
          <h2>Now <span>Showing</span></h2>
          <p>Now Showing at Lupin Cinema

Get ready for an unforgettable movie experience at Lupin Cinema! Discover the latest blockbuster movies, exciting adventures, thrilling action and captivating stories, all waiting for you on our big screens.

From action-packed adventures to fascinating dramas and family entertainment, we bring you a carefully selected collection of movies to make every visit special. Whether you are watching with friends, family or enjoying a movie on your own, Lupin Cinema offers the perfect atmosphere to relax and enjoy great entertainment.

Explore our collection of currently showing movies, check out their descriptions, choose your favourite and book your tickets today.

Your favourite movies, your perfect moments, only at Lupin Cinema!</p>
        </div>

        <Row className="g-4">
          {movies.map((movie, index) => (
            <Col md={4} key={index}>
              <Card className="movie-card">
                <Card.Img variant="top" src={movie.image} />
                <Card.Body>
                  <Card.Title>{movie.name}</Card.Title>
                  <Card.Text>{movie.genre}</Card.Text>
                  <Button href="/booking">Book Now</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default NowShowingp;
