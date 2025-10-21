import {React,  useEffect, useState } from "react";
import "./Loading.css"

const Loading = ({ status, message }) => {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (status === "success") {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 2500);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const confettiPieces = [...Array(60)].map((_, i) => {
    const angle = Math.random() * 360; 
    const distance = 200 + Math.random() * 400; 
    const size = 6 + Math.random() * 6; 
    const color = ["#ff4d4f", "#ffd666", "#36cfc9", "#73d13d", "#9254de", "#ff85c0"][
      Math.floor(Math.random() * 6)
    ];
    const delay = Math.random() * 0.5; 
    return { angle, distance, size, color, delay };
  });

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#327ae7",
        color: "#fff",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="loader-wrapper">
        <div
          className={`circle-loader ${
            status === "success" ? "success" : "spinning"
          }`}
        >
          {status === "success" && (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="50"
              height="50"
              viewBox="0 0 24 24"
              fill="none"
              stroke="green"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6L9 17l-5-5" />
            </svg>
          )}

          {/* Confetti / papers */}
          {showConfetti &&
            confettiPieces.map((piece, i) => (
              <div
                key={i}
                className="confetti-piece"
                style={{
                  width: piece.size + "px",
                  height: piece.size * 1.5 + "px",
                  backgroundColor: piece.color,
                  transform: `rotate(${piece.angle}deg)`,
                  animationDelay: piece.delay + "s",
                  "--distance": piece.distance + "px",
                  "--angle": piece.angle + "deg",
                }}
              />
            ))}
        </div>
        <p style={{ marginTop: "20px", fontSize: "18px" }}>
          {status === "processing"
            ? "Processing..."
            : status === "success"
            ? message || "Login Successful!"
            : "Invalid credentials"}
        </p>
      </div>

     
    </div>
  );
};

export default Loading;
