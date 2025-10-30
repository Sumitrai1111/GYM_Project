import "./Navbar.css";
import { Link } from "react-router-dom";
import logo from "../assets/logo2.png";
import rectangle from "../assets/Rectangle 2.png";
import button1 from "../assets/Rectangle 7 copy 4.png";
import raceImage from "../assets/race-img1.png";
import sppedDot1 from "../assets/Rectangle 7 copy 5.png";
import speedDot2 from "../assets/Rectangle 7 copy 6.png";
import speedDot3 from "../assets/Rectangle 7 copy 7.png";
import speedDot4 from "../assets/Rectangle 7 copy 8.png";
import card1 from "../assets/card1.png";
import card2 from "../assets/card2.png";
import card3 from "../assets/card3.png";
import card4 from "../assets/card4.png";
import { StoreContext } from "../context/StoreContext.jsx";
import { useContext } from "react";
import { toast } from "react-toastify";
import axios from "axios";

const Navbar = ({ setShowLogin }) => {
  const { isAuthenticated, setIsAuthenticated } = useContext(StoreContext);

  const handleLogout = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/user/logout/user",
        {
          withCredentials: true,
        }
      );
      console.log(res);
      toast.success(res.data.message);
      setIsAuthenticated(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <section
        className="top-background"
        style={{ backgroundImage: `url(${rectangle})` }}
      >
        <header>
          <div className="logo">
            <img src={logo} alt="SportX Logo" style={{ height: "48px" }} />
          </div>

          <nav>
            <ul>
              <li>
                <Link to="/">
                  HOME<span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;|</span>
                </Link>
              </li>
              <li>
                <Link to="/company">
                  COMPANY<span>&nbsp;&nbsp;&nbsp;&nbsp;|</span>
                </Link>
              </li>
              <li>
                <Link to="/products">
                  PRODUCTS<span>&nbsp;&nbsp;&nbsp;&nbsp;|</span>
                </Link>
              </li>
              <li>
                <Link to="/contact">CONTACT</Link>
              </li>
              <li>
                {isAuthenticated ? (
                  <Link to="/">
                    <button className="link-button" onClick={handleLogout}>
                      LOGOUT
                    </button>
                  </Link>
                ) : (
                  <Link to="/login">
                    <button
                      className="link-button"
                      onClick={() => setShowLogin(true)}
                    >
                      SIGN IN
                    </button>
                  </Link>
                )}
                {/* <Link to="/login">
                  <button
                    className="link-button"
                    onClick={() => setShowLogin(true)}
                  >
                    SIGN IN
                  </button>
                </Link> */}
              </li>
              <li>
                <Link to="/order">BUY NOW</Link>
              </li>
            </ul>
          </nav>
        </header>
        {/* Hero */}
        <div className="hero">
          <div className="hero-text">
            <h1>
              BOOST
              <br />
              YOUR POWER
              <br />
              NOW
            </h1>
            <p>
              Per inceptos himenaeos. Mauris in erat justo. Nullam ac urna eu
              felis dapibus condimentum sit amet a augue. Sed non neque elit.
              Sed ut imperdiet nisi.
            </p>
            <a href="#" className="btn-img">
              <img src={button1} alt="button image" />
              <span>Click here</span>
            </a>
          </div>
          <img src={raceImage} alt="Cyclist" />
        </div>
        {/*speed-dotsl*/}
        <div className="speed-dots">
          <span>
            <img src={sppedDot1} />
          </span>
          <span>
            <img src={speedDot2} />
          </span>
          <span>
            <img src={speedDot3} />
          </span>
          <span>
            <img src={speedDot4} />
          </span>
        </div>
        {/* Cards */}
        <section className="cards">
          <div className="card" style={{ backgroundImage: `url(${card1})` }}>
            <div className="card-content">
              <h3>LOREM IPSUM DOL MIT SAMET</h3>
              <p>
                Per inceptos himenaeos. Mauris in erat justo. Nullam ac urna eu
                felis dapibus
              </p>
              <a href="#">More &#x25B7;</a>
            </div>
          </div>

          <div
            className="card yellow"
            style={{ backgroundImage: `url(${card2})` }}
          >
            <div className="card-content">
              <h3 style={{ color: "black" }}>LOREM IPSUM DOL MIT SAMET</h3>
              <p style={{ color: "black" }}>
                Per inceptos himenaeos. Mauris in erat justo. Nullam ac urna eu
                felis dapibus
              </p>
              <a href="#" style={{ color: "black" }}>
                More &#x25B7;
              </a>
            </div>
          </div>

          <div
            className="card yellow"
            style={{ backgroundImage: `url(${card3})` }}
          >
            <div className="card-content">
              <h3 style={{ color: "black" }}>LOREM IPSUM DOL MIT SAMET</h3>
              <p style={{ color: "black" }}>
                Per inceptos himenaeos. Mauris in erat justo. Nullam ac urna eu
                felis dapibus
              </p>
              <a href="#" style={{ color: "black" }}>
                More &#x25B7;
              </a>
            </div>
          </div>

          <div className="card" style={{ backgroundImage: `url(${card4})` }}>
            <div className="card-content">
              <h3>LOREM IPSUM DOL MIT SAMET</h3>
              <p>
                Per inceptos himenaeos. Mauris in erat justo. Nullam ac urna eu
                felis dapibus
              </p>
              <a href="#">More &#x25B7;</a>
            </div>
          </div>
        </section>
      </section>
    </div>
  );
};

export default Navbar;
