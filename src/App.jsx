import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { Suspense, lazy } from "react";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

// ✅ Shared Layout
import Header from "./components/Header";
import Footer from "./components/Footer";

// ✅ Lazy-loaded Pages (Code Splitting for Performance)
const Home = lazy(() => import("./pages/Home"));
const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const Cart = lazy(() => import("./pages/Cart"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const Checkout = lazy(() => import("./pages/Checkout"));
const Thankyou = lazy(() => import("./pages/Thankyou"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const Blogs = lazy(() => import("./pages/Blogs"));
const FAQ = lazy(() => import("./pages/Faq"));
const Orders = lazy(() => import("./pages/Orders"));
const BlogDetails = lazy(() => import("./pages/BlogDetails"));

// ✅ Admin Pages
const AdminLayout = lazy(() => import("./components/AdminLayout"));
const ProductsAdmin = lazy(() => import("./pages/admin/ProductsAdmin"));
const OrdersAdmin = lazy(() => import("./pages/admin/OrdersAdmin"));
const BlogsAdmin = lazy(() => import("./pages/admin/BlogsAdmin"));
const UsersAdmin = lazy(() => import("./pages/admin/UsersAdmin"));
const ContactsAdmin = lazy(() => import("./pages/admin/ContactsAdmin"));
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
import AdminRoute from "./components/AdminRoute";
import ProductList from "./pages/ProductList";

// Individual Collectoin Pages
import AccessoriesCollection from "./pages/AccessoriesCollection";
import ElectronicsCollection from "./pages/ElectronicsCollection";
import HomeCollection from "./pages/HomeCollection";
import MensCollection from "./pages/MensCollection";
import WomenCollection from "./pages/WomenCollection";

// ✅ Wrapper to hide Header/Footer in admin routes
const LayoutWrapper = ({ children }) => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoute && <Header />}
      <main className="min-h-[85vh] bg-gray-100">{children}</main>
      {!isAdminRoute && <Footer />}
    </>
  );
};

function App() {
  return (
    <Router>
      <LayoutWrapper>
        <Suspense fallback={<div className="text-center p-10">Loading...</div>}>
          <Routes>
            {/* ✅ Customer-facing */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/blog" element={<Blogs />} />
            <Route path="/blog/:id" element={<BlogDetails />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/thankyou" element={<Thankyou />} />
            <Route path="/orders" element={<Orders />} />

            <Route path="/accessoriescol" element={<AccessoriesCollection />} />
            <Route path="/electronicscol" element={<ElectronicsCollection />} />
            <Route path="/homecol" element={<HomeCollection />} />
            <Route path="/mencol" element={<MensCollection />} />
            <Route path="/womencol" element={<WomenCollection />} />

            {/* ✅ Admin Login */}
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* ✅ Admin Protected Routes */}
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <AdminLayout />
                </AdminRoute>
              }
            >
              <Route path="products" element={<ProductsAdmin />} />
              <Route path="orders" element={<OrdersAdmin />} />
              <Route path="blogs" element={<BlogsAdmin />} />
              <Route path="users" element={<UsersAdmin />} />
              <Route path="contacts" element={<ContactsAdmin />} />
            </Route>
            <Route path="*" element={<div className="p-10 text-center">404 Page Not Found</div>} />

          </Routes>
        </Suspense>
      </LayoutWrapper>

      {/* ✅ Toast Notifications */}
      <ToastContainer position="top-right" autoClose={2000} />
    </Router>
  );
}

export default App;
