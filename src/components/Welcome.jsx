import React from "react";
import "./Welcome.css";

const Welcome = () => {
  return (
    <div className="welcome-container">
      <div className="welcome-content">
        <h1 className="welcome-title">Welcome to the App!</h1>
        <p className="welcome-message">You have successfully logged in.</p>
      </div>
    </div>
  );
};

export default Welcome;
