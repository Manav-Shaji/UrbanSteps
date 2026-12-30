import { Accordion, Badge, Breadcrumb, Button, Col, Container, Row } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import { Star } from "lucide-react";
import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";
function ProductDetails({ products, handleAddToCart }) {
  const { id } = useParams();
  const cartItems = useSelector((state) => state.cart);
  const product = products.find((item) => item.id === Number(id));
  if (!product) {
    return (
      <Container
        as="main"
        className="product-detail-page product-not-found text-center"
      >
        <p className="section-eyebrow">Product details</p>
        <h1>Product not found.</h1>
        <Button as={Link} to="/" variant="primary">
          Back to home
        </Button>
      </Container>
    );
  }
  const related = products.filter(item => item.id !== product.id && item.category === product.category).slice(0, 4);
  const isOutOfStock = product.stock < 1;
  const isInCart = cartItems.some((item) => item.id === product.id);
  return (
    <Container as="main" className="product-detail-page">
      <Breadcrumb className="urban-breadcrumb"><Breadcrumb.Item linkAs={Link} linkProps={{ to: "/" }}>Home</Breadcrumb.Item><Breadcrumb.Item linkAs={Link} linkProps={{ to: "/products" }}>Shop</Breadcrumb.Item><Breadcrumb.Item active>{product.name}</Breadcrumb.Item></Breadcrumb>
      <Row className="g-3 g-lg-4 align-items-center">
        <Col md={6}>
          <div className="product-detail-image-wrap">
            <img
              src={product.image}
              alt={`${product.name} by ${product.brand}`}
              className="product-detail-image"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </Col>
        <Col md={6}>
          <div className="product-detail-copy">
            <Badge bg="light" text="dark" className="product-detail-category">
              {product.category}
            </Badge>
            <p className="product-detail-brand">{product.brand}</p>
            <h1 className="product-detail-title">{product.name}</h1>
            <p className="product-detail-price">
              ₹{product.price.toLocaleString("en-IN")}
            </p>
            <p className="product-detail-rating">
              <Star fill="currentColor" aria-hidden="true" />
              <span>Rated {product.rating} out of 5</span>
            </p>
            <p className="product-detail-stock">
              <span
                className={isOutOfStock ? "out-of-stock" : ""}
                aria-hidden="true"
              />
              {product.stock > 0
                ? `${product.stock} in stock`
                : "Currently out of stock"}
            </p>
            {product.description && (
              <p className="product-detail-description">
                {product.description}
              </p>
            )}
            <div className="product-detail-actions">
              {isInCart ? (
                <Button
                  as={Link}
                  to="/cart"
                  variant="primary"
                  className="product-detail-add">
                  Go to Cart
                </Button>
              ) : (
                <Button
                  variant="primary"
                  className="product-detail-add"
                  disabled={isOutOfStock}
                  onClick={() => handleAddToCart(product)}>
                  {isOutOfStock ? "Out of Stock" : "Add to Cart"}
                </Button>
              )}
            </div>
            <Link to="/products" className="product-detail-back">Continue browsing</Link>
            <Accordion defaultActiveKey="0" className="urban-detail-accordion">
              <Accordion.Item eventKey="0"><Accordion.Header>Product overview</Accordion.Header>
                <Accordion.Body>{product.description || `${product.name} by ${product.brand} · ${product.category}.`}</Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="1"><Accordion.Header>Availability</Accordion.Header>
                <Accordion.Body>{isOutOfStock ? "Currently out of stock." : `${product.stock} available in this demo store.`}</Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </div>
        </Col>
      </Row>
      {related.length > 0 && <section className="urban-related"><div className="home-section-heading"><div><p className="section-eyebrow">More to explore</p><h2>You might also like.</h2></div><Button as={Link} to="/products" variant="outline-dark">Shop collection</Button></div><ProductCard products={related} handleAddToCart={handleAddToCart} /></section>}
    </Container>
  );
}
export default ProductDetails;
