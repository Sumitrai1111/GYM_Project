import "./Main.css";
import sample1 from "../assets/sample1.png";
import sample2 from "../assets/sample2.png";
import sample3 from "../assets/sample_3.png";
import btn2 from "../assets/btn2.png";
import banner1 from "../assets/banner1.png";
import banner2 from "../assets/banner2.png";
import middleBackground from "../assets/Background.png";
import btn4 from "../assets/btn4.png";
import btn5 from "../assets/btn5.png";

const Main = () => {
  return (
    <div className="container">
      {/*Explore products*/}
      <div
        className="middle-background"
        style={{ backgroundImage: `url(${middleBackground})` }}
      >
        <section className="white-background">
          <div className="explore">
            <h2>EXPLORE THE NEWEST PRODUCTS</h2>
            <p>
              Per inceptos himenaeos. Mauris in erat justo. Nullam ac urna eu
              felis dapibus condimentum sit
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;augue.
              Sed non neque elit. Sed ut imperdiet nisi. Proin condimentu.
            </p>

            <div className="products">
              <div className="product">
                <img src={sample1} alt="Blouse" />
                <div className="product-text">
                  <p>Shoes</p>
                  <span>$27.00</span>
                </div>
              </div>
              <div className="product">
                <img
                  src={sample2}
                  alt="shirt"
                  style={{ width: "400px", height: "300" }}
                />
                <div className="product-text">
                  <p>T-shirt</p>
                  <span>$27.00</span>
                </div>
              </div>
              <div className="product">
                <img
                  src={sample3}
                  alt="shoes"
                  style={{ width: "400px", height: "300" }}
                />
                <div className="product-text">
                  <p>Shoes</p>
                  <span>$27.00</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*White angled section with female athlete */}
        <section>
          <div className="performance">
            <div className="performance-text">
              <h2>BRING YOUR PERFORMANCE TO HIGHER LEVEL</h2>
              <p>
                Per inceptos himenaeos. Mauris in erat justo. Nullam ac urna eu
                felis dapibus condimentum sit amet a augue. Sed non neque elit.
                Sed ut imperdiet nisi. Proin condimentum.
              </p>
              <a href="#" className="btn">
                <img src={btn2} alt="btn2" />
                <span>Know</span>
              </a>
            </div>
            <div className="performance-img">
              <img
                src={banner1}
                alt="Athlete"
                style={{ width: "110%", height: " 570px" }}
              />
            </div>
          </div>
        </section>
        {/*Yellow angled section with crouching athlete */}
        <section>
          <div className="performance reverse">
            <div className="performance-img">
              <img
                src={banner2}
                alt="Athlete"
                style={{
                  width: "99%",
                  height: "580px",
                  marginLeft: "25%",
                  marginTop: "6%",
                }}
              />
            </div>
            <div className="performance-text">
              <h2 style={{ color: "white" }}>
                BRING YOUR PERFORMANCE TO HIGHER LEVEL
              </h2>
              <p>
                Per inceptos himenaeos. Mauris in erat justo. Nullam ac urna eu
                felis dapibus condimentum sit amet a augue. Sed non neque elit.
                Sed ut imperdiet nisi. Proin condimentum.
              </p>
              <a href="#" className="btn">
                <img src={btn2} alt="btn2" />
                <span>Know</span>
              </a>
            </div>
          </div>
        </section>
        {/*Newsletter Section */}
        <section className="newsletter">
          <div className="newsletter-content">
            <h3>
              Sign up to our newsletter
              <br />
              <span>& get a 10% off voucher</span>
            </h3>
          </div>
          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Enter Your Email"
              required
              style={{ backgroundImage: `url(${btn4})` }}
            />
            <button type="submit" style={{ backgroundImage: `url(${btn5})` }}>
              Submit
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default Main;
