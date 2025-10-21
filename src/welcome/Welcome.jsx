import React from "react";
import { useNavigate } from "react-router-dom";
import "./Welcome.css";

const Welcome = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    
    navigate("/"); 
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome!</h1>
      <p>You have successfully logged in.</p>
      <button
      className="logout-btn"
        onClick={handleLogout}
        
      >
        Logout
      </button>
    </div>
  );
};

export default Welcome;

