
import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

import ComingSoonPage from '../../Pages/ComingSoonPage';

function ComingSoonp() {
  const movies = [
    { name: 'The Last Kingdom', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0o2uQkDHZH4YG-ioIlWl78q53zV8FBQ3IZXE9W2nADQ&s=10' },
    { name: 'Space Adventure', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaDl2wrbzOdv7IQ9BZeDsuFvR3Dp8l8wOxP5Rq7KfC0w&s=10' },
    { name: 'Final Mission', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvq17Pbi8N4O9t7RctgdCkdfr0vcIKG73Pidl-Bj8pRQ&s=10' }
  ];

  return (
    <section className="coming-section">
      <Container>
        <div className="text-center mb-5">
          <h2>Coming <span>Soon</span></h2>
          <p>
            
          Coming Soon – Exciting Movies Are on Their Way!

Get ready for an exciting new world of entertainment at Lupin Cinema! The excitement never ends as we prepare to bring you a fresh collection of upcoming movies filled with action, adventure, comedy, romance, drama and thrilling stories.

We are always working to bring the latest and most anticipated movies to our big screens so you can enjoy unforgettable moments with friends, family and loved ones. From highly anticipated blockbusters to exciting new releases, there is always something special waiting for you.

Stay updated with our upcoming movie releases, explore new movie posters, discover what's arriving next and get ready to be among the first to experience these amazing films.

Something Exciting Is Coming!

The wait is almost over! Our upcoming movie collection promises more entertainment, more excitement and more unforgettable cinema experiences. Keep visiting our website for release dates, movie information and booking announcements.

 Be the First to Know

Don't miss out on the movies everyone will be talking about. Stay connected with Lupin Cinema and get ready to reserve your tickets when your favourite movies arrive.

Lupin Cinema – Where Every Movie Becomes an Experience!
          </p>
        </div>

        <Row className="g-4">
          {movies.map((movie, index) => (
            <Col md={4} key={index}>
              <Card className="coming-card">
                <Card.Img src={movie.image} />
                <Card.Body>
                  <Card.Title>{movie.name}</Card.Title>
                  <span>Coming Soon</span>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default ComingSoonp;
