import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./Navbar/Navbar";
import Hero from "./Home/Hero";
import FeaturedSection from "./Featured/FeaturedSection";
import NewArrivals from "./NewArrivals/NewArrivals";
import Categories from "./Categories/Categories";
import Join from "./Join/Join";
import Footer from "./Footer/Footer";
import Login from "./Login/Login";
import Signup from "./Signup/Signup";
import Running from "./Running/Running";
import TopBar from "./components/TopBar";
import ComingSoon from "./pages/ComingSoon";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <TopBar />
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <FeaturedSection />
              <NewArrivals />
              <Categories />
              <Join />
              <Footer />
            </>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<FeaturedSection />} />
        <Route path="/running" element={<Running />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
