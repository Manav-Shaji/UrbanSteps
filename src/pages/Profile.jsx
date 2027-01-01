import { Badge, Button, Card, Col, Container, ListGroup, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { userLogout } from "../redux/userSlice.js";
import { ArrowRight, LayoutDashboard, Package, ShoppingBag, UserRound } from "lucide-react";
function Profile() {
  const user = useSelector((state) => state.user.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogout = () => {
    dispatch(userLogout());
    toast.info("You have been logged out.", { toastId: "logout-success" });
    navigate("/login");
  };
  if (!user) {
    return (
      <main className="account-page profile-page">
        <Container>
          <section className="account-panel text-center">
            <h1>No profile found</h1>
            <p>Create an account to view your profile.</p>
            <Button as={Link} to="/register" variant="primary">
              Register
            </Button>
          </section>
        </Container>
      </main>
    );
  }
  const roleLabels = {
    admin: "Admin",
    seller: "Seller",
    user: "User",
  };
  const fullName = user.fullName?.trim() || "User";
  const role = roleLabels[user.role] || "User";
  return (
    <main className="account-page profile-page">
      <Container>
        <Row className="g-3 urban-profile-layout">
          <Col xs={12} lg={7}>
            <Card className="profile-card urban-profile-card h-100">
              <Card.Body className="profile-card-body">
                <div className="profile-avatar">
                  {fullName.charAt(0).toUpperCase()}
                </div>
                <div className="profile-heading">
                  <p className="section-eyebrow">My account</p>
                  <h1>{fullName}</h1>
                  <Badge className="urban-role-badge" bg="secondary">{role} account</Badge>
                </div>
                <dl className="profile-details">
                  <div>
                    <dt>Email</dt>
                    <dd>{user.email || "Not provided"}</dd>
                  </div>
                  <div>
                    <dt>Role</dt>
                    <dd>{role}</dd>
                  </div>
                  <div>
                    <dt>Phone Number</dt>
                    <dd>{user.phone || "Not provided"}</dd>
                  </div>
                  <div>
                    <dt>Address</dt>
                    <dd>{user.address || "Not provided"}</dd>
                  </div>
                </dl>
                <Button
                  variant="primary"
                  className="profile-logout-button"
                  onClick={handleLogout}
                >
                  Log out
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} lg={5}>
            <Card className="urban-profile-links h-100"><Card.Body>
              <span className="urban-profile-icon"><UserRound size={24}/></span>
              <p className="section-eyebrow mt-3">Your UrbanSteps space</p>
              <h2>Account shortcuts.</h2>
              <p className="text-muted">Find your orders and explore your next pair.</p>
              <ListGroup variant="flush">
                <ListGroup.Item as={Link} to={user.role === "user" ? "/user/dashboard" : "/dashboard"} action><LayoutDashboard size={18}/> My dashboard <ArrowRight size={16}/></ListGroup.Item>
                <ListGroup.Item as={Link} to="/user/orders" action><Package size={18}/> My orders <ArrowRight size={16}/></ListGroup.Item>
                <ListGroup.Item as={Link} to="/products" action><ShoppingBag size={18}/> Explore collection <ArrowRight size={16}/></ListGroup.Item>
              </ListGroup>
            </Card.Body></Card>
          </Col>
        </Row>
      </Container>
    </main>
  );
}
export default Profile;
