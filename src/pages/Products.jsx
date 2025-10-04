import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, Button, Row, Col } from "react-bootstrap";

function Products() {
  const [products, setProducts] = useState([]);

  // استدعاء API (مؤقتاً نجيب بيانات من fakestoreapi)
  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Our Products</h2>
      <Row>
        {products.map((product) => (
          <Col md={3} sm={6} xs={12} key={product.id} className="mb-4">
            <Card>
              <Card.Img
                variant="top"
                src={product.image}
                style={{ height: "200px", objectFit: "contain" }}
              />
              <Card.Body>
                <Card.Title>{product.title.substring(0, 20)}...</Card.Title>
                <Card.Text>${product.price}</Card.Text>
                <Button variant="primary">View Details</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default Products;

