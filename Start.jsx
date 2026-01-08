import React from "react";
import { useNavigate } from "react-router-dom";

export default function Start() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white",
      }}
    >
      <button
        onClick={() => navigate("/quiz")}
        style={{
          backgroundColor: "green",
          color: "white",
          padding: "15px 50px",
          fontSize: "20px",
          fontWeight: "bold",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        START
      </button>
    </div>
  );
}
