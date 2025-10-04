import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Card, Button, Spinner } from "react-bootstrap";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p>Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    return <h3 className="text-center mt-5">Product not found</h3>;
  }

  return (
    <div className="container mt-5">
      <Card className="p-3 shadow">
        <div className="row">
          <div className="col-md-6 text-center">
            <Card.Img
              src={product.image}
              alt={product.title}
              style={{ height: "300px", objectFit: "contain" }}
            />
          </div>
          <div className="col-md-6">
            <h2>{product.title}</h2>
            <p className="text-muted">{product.category}</p>
            <h4 className="text-success">${product.price}</h4>
            <p>{product.description}</p>
            <Button variant="primary" size="lg">
              Add to Cart
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default ProductDetails;
