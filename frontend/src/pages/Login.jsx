import { useState, useEffect, useContext } from "react";
import crossIcon from "../assets/cross_icon.png";
import "./Login.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { StoreContext } from "../context/StoreContext.jsx";

const Login = ({ setShowLogin }) => {
  const [currentState, setCurrentState] = useState("Login");
  const { setIsAuthenticated } = useContext(StoreContext);
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    email: "",
    password: "",
    role: "User",
  });

  const navigate = useNavigate();

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData((data) => ({
      ...data,
      [name]: value,
    }));
  };

  // useEffect(() => {
  //   console.log(data);
  // }, [data]);

  const handleLogin = async (e) => {
    e.preventDefault();
    let newUrl = "http://localhost:3000";
    if (currentState === "Login") {
      newUrl += "/api/user/login";
    } else {
      newUrl += "/api/register/user";
    }

    try {
      const response = await axios.post(newUrl, data, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });
      console.log(response.data.message);
      toast.success(response.data.message);
      setShowLogin(false);
      setIsAuthenticated(true);
      navigate("/");
    } catch (error) {
      toast.error(error.response.data.message);
      console.log(error.message);
    }
  };

  return (
    <div className="login-popup">
      <form className="login-popup-container" onSubmit={handleLogin}>
        <div className="login-popup-title">
          <h2 style={{ color: "#ffcc00" }}>{currentState}</h2>
          <img onClick={() => setShowLogin(false)} src={crossIcon} />
        </div>
        <div className="login-popup-inputs">
          {currentState === "Login" ? (
            <></>
          ) : (
            <>
              <input
                name="name"
                onChange={onChangeHandler}
                value={data.name}
                type="text"
                placeholder="Your name"
                required
              />
              <input
                name="phone"
                onChange={onChangeHandler}
                value={data.phone}
                type="text"
                placeholder="Your phone number"
                required
              />
              <input
                name="dob"
                onChange={onChangeHandler}
                value={data.dob}
                type="Date"
                placeholder="Your DOB"
                required
              />
            </>
          )}

          <input
            name="email"
            onChange={onChangeHandler}
            value={data.email}
            type="email"
            placeholder="Your email"
            required
          />
          <input
            name="password"
            onChange={onChangeHandler}
            value={data.password}
            type="password"
            placeholder="Password"
            required
          />
        </div>
        <button type="submit">
          {currentState === "Sign Up" ? "Create account" : "Login"}
        </button>
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p style={{ color: " #ffcc00" }}>
            By continuing, i agree to the terms of use & privacy policy.
          </p>
        </div>
        {currentState === "Login" ? (
          <p style={{ color: " #ffcc00" }}>
            Create a new account?{" "}
            <span onClick={() => setCurrentState("Sign Up")}>Click here</span>
          </p>
        ) : (
          <p style={{ color: " #ffcc00" }}>
            Already have an account?{" "}
            <span onClick={() => setCurrentState("Login")}>Login here</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default Login;
