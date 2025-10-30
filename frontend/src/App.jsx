import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Main from "./components/Main.jsx";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Company from "./pages/Company.jsx";
import Login from "./pages/Login.jsx";
import Products from "./pages/Products.jsx";
import Order from "./pages/Order.jsx";
import { useContext, useState } from "react";
// import { ThemContext } from "./context/ThemContext.jsx";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  // const { theme, toggleTheme } = useContext(ThemContext);
  return (
    <>
      {/* <div style={{ background: theme === "dark" ? "#333" : "#fff" }}>
        <button onClick={toggleTheme}>Switch Theme</button>
      </div> */}

      <BrowserRouter>
        <Navbar setShowLogin={setShowLogin} />
        {showLogin ? <Login setShowLogin={setShowLogin} /> : <></>}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/company" element={<Company />} />
          <Route path="/products" element={<Products />} />
          {/* <Route path="/login" element={<Login />} /> */}
          <Route path="/order" element={<Order />} />
        </Routes>
        <Main />
        <Footer />
        <ToastContainer position="top-center" />
      </BrowserRouter>
    </>
  );
}

export default App;

// HTML_CSS_Layout\sumit_project\frontend
//HTML_CSS_Layout\sumit_project\backend
