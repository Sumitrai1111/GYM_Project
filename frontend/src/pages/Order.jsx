import React, { useContext } from "react";
import { StoreContext } from "../context/StoreContext.jsx";
import { useNavigate, Navigate } from "react-router-dom";

const Order = () => {
  const { isAuthenticated } = useContext(StoreContext);

  if (!isAuthenticated) {
    return <Navigate to={"/login"} />;
  }
  return <div>Order</div>;
};

export default Order;
