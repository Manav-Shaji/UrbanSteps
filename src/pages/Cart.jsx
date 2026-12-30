import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, Card, Col, Container, Modal, Row } from "react-bootstrap";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  decreaseQuantity,
  increaseCartItemQuantity,
  removeCartItem,
} from "../redux/cartSlice.js";

function Cart({ cartItems }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const products = useSelector((state) => state.products);
  const user = useSelector((state) => state.user.currentUser);
  const [selectedItem, setSelectedItem] = useState(null);
  const detailedCartItems = cartItems.map((item) => {
    const product = products.find((product) => product.id === item.id);
    const currentItem = product || item;
    return {
      ...item,
      currentItem,
      stock: product ? product.stock : 0,
      subtotal: currentItem.price * item.quantity,
    };
  });
  const totalItems = detailedCartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  const grandTotal = detailedCartItems.reduce(
    (total, item) => total + item.subtotal,
    0,
  );

  const handleRemove = () => {
    if (!selectedItem) return;
    dispatch(removeCartItem(selectedItem.id));
    setSelectedItem(null);
  };

  const handleCheckout = () => {
    if (!user) {
      toast.info("Please log in to checkout");
      navigate("/login", {
        state: { from: { pathname: "/checkout" } },
      });
      return;
    }
    navigate("/checkout");
  };

  return (
    <main className="account-page">
      <Container>
        <header className="account-page-heading">
          <p className="section-eyebrow">Your selection</p>
          <h1>Shopping Cart</h1>
        </header>
        {cartItems.length === 0 ? (
          <div className="cart-panel cart-empty-state" role="status">
            <h2>Your cart is empty</h2>
            <p>Add a product to display here.</p>
            <Button as={Link} to="/products" variant="primary">
              Continue Shopping
            </Button>
          </div>
        ) : (
          <Row className="g-3 urban-cart-layout">
            <Col lg={8}>
              <Card className="urban-cart-items">
                <Card.Header><ShoppingBag size={19} /> Your selection <span>{totalItems} items</span></Card.Header>
                <Card.Body className="p-0">
                  {detailedCartItems.map(item => {
                    const { currentItem, stock, subtotal } = item;
                    return (
                      <div className="urban-cart-item" key={item.id}>
                        <Link to={`/details/${item.id}`} className="urban-cart-image"><img src={currentItem.image} alt={currentItem.name}  loading="lazy" decoding="async" /></Link>
                        <div className="urban-cart-info">
                          <Link to={`/details/${item.id}`}>{currentItem.name}</Link>
                          <small>{currentItem.brand}</small>
                          <span>₹{currentItem.price.toLocaleString("en-IN")} / pair</span>
                        </div>
                        <div className="cart-quantity-control">
                          <Button variant="outline-secondary" className="cart-quantity-button" aria-label={`Decrease ${item.name} quantity`} disabled={item.quantity <= 1} onClick={() => dispatch(decreaseQuantity(item.id))}><Minus size={15}/></Button>
                          <span className="cart-quantity-value">{item.quantity}</span>
                          <Button variant="outline-secondary" className="cart-quantity-button" aria-label={`Increase ${item.name} quantity`} disabled={item.quantity >= stock} onClick={() => dispatch(increaseCartItemQuantity(item.id))}><Plus size={15}/></Button>
                        </div>
                        <strong className="urban-cart-subtotal">₹{subtotal.toLocaleString("en-IN")}</strong>
                        <Button variant="outline-danger" className="cart-remove-button" aria-label={`Remove ${item.name} from cart`} title={`Remove ${item.name}`} onClick={() => setSelectedItem(item)}><Trash2 size={17}/></Button>
                      </div>
                    );
                  })}
                </Card.Body>
              </Card>
              <Button as={Link} to="/products" variant="outline-dark" className="mt-3">Continue shopping</Button>
            </Col>
            <Col lg={4}>
              <Card className="urban-cart-order"><Card.Body>
                <p className="section-eyebrow">Your bag</p><h2>Order summary</h2>
                <div className="urban-cart-total"><span>Items</span><strong>{totalItems}</strong></div>
                <div className="urban-cart-total"><span>Subtotal</span><strong>₹{grandTotal.toLocaleString("en-IN")}</strong></div>
                <div className="urban-cart-grand"><span>Grand total</span><strong>₹{grandTotal.toLocaleString("en-IN")}</strong></div>
                <Button className="cart-checkout-button w-100" onClick={handleCheckout}>Checkout</Button>
              </Card.Body></Card>
            </Col>
          </Row>
        )}
      </Container>
      <Modal
        className="store-confirm-modal"
        show={Boolean(selectedItem)}
        onHide={() => setSelectedItem(null)}
        centered
        aria-labelledby="cart-remove-modal-title">
        <Modal.Header closeButton>
          <Modal.Title
            id="cart-remove-modal-title"
            className="store-confirm-title">
            <span className="store-confirm-icon">
              <Trash2 size={19} />
            </span>
            <span>Remove item from cart?</span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="store-confirm-message">
            Remove <strong>{selectedItem?.name}</strong> from your cart?
          </p>
          <p className="store-confirm-note mb-0">
            The item and its quantity will be removed from your cart.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-dark" onClick={() => setSelectedItem(null)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleRemove}>
            Remove item
          </Button>
        </Modal.Footer>
      </Modal>
    </main>
  );
}

export default Cart;
