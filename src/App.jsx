import { lazy, Suspense, useEffect, useRef } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import { addToCart } from "./redux/cartSlice.js";
import PublicLayout from "./Layouts/PublicLayout.jsx";
import AdminLayout from "./Layouts/AdminLayout.jsx";
import UserLayout from "./Layouts/UserLayout.jsx";
import Protect from "./utils/Protect.jsx";
import Home from "./pages/Home.jsx";
import Unauthorized from "./pages/Unauthorized.jsx";

// Load other pages only when the user opens them.
const About = lazy(() => import("./pages/About.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const Category = lazy(() => import("./pages/Category.jsx"));
const ProductDetails = lazy(() => import("./pages/ProductDetails.jsx"));
const Products = lazy(() => import("./pages/Products.jsx"));
const Auth = lazy(() => import("./pages/Auth.jsx"));
const Cart = lazy(() => import("./pages/Cart.jsx"));
const Checkout = lazy(() => import("./pages/Checkout.jsx"));
const OrderSuccess = lazy(() => import("./pages/OrderSuccess.jsx"));
const Profile = lazy(() => import("./pages/Profile.jsx"));
const ListProducts = lazy(() => import("./Admin/ListProducts.jsx"));
const AddProduct = lazy(() => import("./Admin/AddProduct.jsx"));
const EditProduct = lazy(() => import("./Admin/EditProduct.jsx"));
const ListUsers = lazy(() => import("./Admin/ListUsers.jsx"));
const Dashboard = lazy(() => import("./Admin/components/Dashboard.jsx"));
const UserDashboard = lazy(() => import("./User/UserDashboard.jsx"));
const UserOrders = lazy(() => import("./User/UserOrders.jsx"));

function RouteEffects() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) {
      return;
    }
    previousPath.current = pathname;
    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      document.getElementById("main-content")?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}

function App() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products);
  const users = useSelector((state) => state.user.users);
  const cartItems = useSelector((state) => state.cart);
  const theme = useSelector((state) => state.theme.mode);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const handleAddToCart = (product) => {
    const result = dispatch(addToCart(product));
    if (!result) {
      toast.error(
        product.stock < 1
          ? "Product is out of stock"
          : "Maximum stock limit reached",
      );
      return;
    }
    toast.success("Product added to cart");
  };
  return (
    <BrowserRouter>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <RouteEffects />
      <ToastContainer
        position="bottom-center"
        autoClose={2000}
        limit={3}
        closeOnClick
        newestOnTop
        pauseOnFocusLoss
        pauseOnHover
        draggable
        theme={theme === "dark" ? "dark" : "light"}
      />
      <Suspense fallback={<div className="route-loading" role="status">Loading page...</div>}>
        <Routes>
          <Route element={<PublicLayout cartItems={cartCount} />}>
            <Route
              path="/"
              element={
                <Home products={products} handleAddToCart={handleAddToCart} />
              }
            />
            <Route
              path="/products"
              element={
                <Products products={products} handleAddToCart={handleAddToCart} />
              }
            />
            <Route
              path="/categories/:category"
              element={
                <Category products={products} handleAddToCart={handleAddToCart} />
              }
            />
            <Route
              path="/details/:id"
              element={
                <ProductDetails
                  products={products}
                  handleAddToCart={handleAddToCart}
                />
              }
            />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/cart" element={<Cart cartItems={cartItems} />} />
            <Route
              element={
                <Protect allowedRoles={["user", "seller", "admin"]} />
              }>
              <Route
                path="/checkout"
                element={<Checkout cartItems={cartItems} />}
              />
              <Route
                path="/order-success/:orderId"
                element={<OrderSuccess />}
              />
            </Route>
            <Route path="/login" element={<Auth />} />
            <Route path="/register" element={<Auth />} />
            <Route path="/unauthorized" element={<Unauthorized />} />
          </Route>

          <Route element={<Protect allowedRoles={["admin", "seller"]} />}>
            <Route element={<AdminLayout cartItems={cartCount} />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route
                path="/product"
                element={<Navigate to="/product/list" replace />}
              />
              <Route
                path="/product/list"
                element={<ListProducts products={products} />}
              />
              <Route path="/product/add" element={<AddProduct />} />
              <Route
                path="/product/edit/:id"
                element={<EditProduct products={products} />}
              />
            </Route>
          </Route>
          <Route element={<Protect allowedRoles={["user", "seller", "admin"]} />}>
            <Route element={<UserLayout cartItems={cartCount} />}>
              <Route
                path="/user"
                element={<Navigate to="/user/dashboard" replace />}
              />
              <Route path="/user/dashboard" element={<UserDashboard />} />
              <Route path="/user/orders" element={<UserOrders />} />
            </Route>
          </Route>
          <Route element={<Protect allowedRoles={["admin"]} />}>
            <Route element={<AdminLayout cartItems={cartCount} />}>
              <Route
                path="/admin"
                element={<Navigate to="/dashboard" replace />}
              />
              <Route path="/admin/users" element={<ListUsers users={users} />} />
              <Route
                path="/product/users"
                element={<Navigate to="/admin/users" replace />}
              />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
