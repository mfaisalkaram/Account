// App.jsx
import React, { useState } from "react";
import Login from "./component/Login/Login";
import Signup from "./component/Signup/Signup";

const App = () => {
  const [isLogin, setIsLogin] = useState(true);

  // Inline styles
  const containerStyle = {
    maxWidth: "400px",
    margin: "50px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    backgroundColor: "#f9f9f9",
  };

  const toggleStyle = {
    marginTop: "20px",
    color: "#007bff",
    cursor: "pointer",
    textDecoration: "underline",
    fontSize: "14px",
  };

  return (
    <div style={containerStyle}>
      {isLogin ? <Login /> : <Signup />}
      <p style={toggleStyle} onClick={() => setIsLogin(!isLogin)}>
        {isLogin
          ? "Don't have an account? Sign Up"
          : "Already have an account? Login"}
      </p>
    </div>
  );
};

export default App;
