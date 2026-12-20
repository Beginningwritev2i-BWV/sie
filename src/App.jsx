
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import About from "./pages/About";
import Career from "./pages/Career";
import Contact from "./pages/Contact";

import Login from "./pages/SignIn";
import LandingPage from "./pages/LandingPage";
import Register from "./pages/Register";

import AdminLogin from "./pages/AdminLogin";
import AdminPage from "./pages/AdminPage";

import "./styles/style.css";

function AppLayout() {
  const location = useLocation();

  const isAdminRoute =
    location.pathname === "/admin-login" ||
    location.pathname.startsWith("/admin-dashboard");

  return (
    <>
      <ScrollToTop />

      {!isAdminRoute && <Navbar />}

      <Routes>
        {/* Main Website */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/career" element={<Career />} />
        <Route path="/contact" element={<Contact />} />

        {/* User Account */}
        <Route path="/login" element={<LandingPage />} />
        <Route path="/signin" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Portal */}
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminPage />} />

        {/* Not Found */}
        <Route
          path="*"
          element={
            <div style={{
              minHeight: "60vh",
              display: "grid",
              placeItems: "center",
              textAlign: "center",
              padding: "30px"
            }}>
              <div>
                <h1>404 - Page Not Found</h1>
                <a href="/">Return to Home</a>
              </div>
            </div>
          }
        />
      </Routes>

      {!isAdminRoute && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
