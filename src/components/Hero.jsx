import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

function Hero() {
  return (
    <div className="bg-light py-5">
      <Container>
        <Row className="align-items-center">
          <Col md={6}>
            <h1>Welcome to MyShop</h1>
            <p>Find the best products at the best prices.</p>
            <Button variant="primary" href="/products">Shop Now</Button>
          </Col>
          <Col md={6}>
            <img 
              src="https://via.placeholder.com/500" 
              alt="Shopping" 
              className="img-fluid rounded"
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Hero;
