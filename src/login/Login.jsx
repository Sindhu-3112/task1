import React, { useState, lazy, Suspense } from "react";
import book from "../assets/book.jpg";
import { Row, Col,Carousel,Card } from "antd";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import Loading from "../loading/Loading";
import { FiAtSign,FiLock } from "react-icons/fi";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import img6 from "../assets/img6.jpg";
import img7 from "../assets/img7.jpg";
import img8 from "../assets/img8.jpg";
import img9 from "../assets/img9.jpg";
import img10 from "../assets/img10.jpg";



const Welcome = lazy(() => import("../welcome/Welcome"));

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
 const [loadingStatus, setLoadingStatus] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();


const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Enter a valid email";

    if (!password) newErrors.password = "Password is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setLoadingStatus("processing");

  
      setTimeout(() => {
        if (email === "a@g.com" && password === "123") {
         
          setLoadingStatus("success");

         
          setTimeout(() => {
            setIsLoggedIn(true);
            setLoadingStatus(""); 
          }, 1200);
        } else {
        
          setLoadingStatus("error");

          setTimeout(() => {
            setLoadingStatus("");
          }, 1500);
        }
      }, 1500);
    }
  };


  if (loadingStatus) {
    return (
      <Loading
        status={loadingStatus}
        message={loadingStatus === "error" ? "Invalid email or password" : undefined}
      />
    );
  }

 
  if (isLoggedIn) {
    return (
    
    <Welcome />
    );
  }

  const cardStyle = {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "24px",
    color: "#fff",
    textAlign: "center",
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  return (
    <Row className="login-container">
      {/* Left side */}
      <Col xs={0} md={12} className="left-side">
       <Carousel dots autoplay effect="scrollx" style={{ height: "100vh" }}>
          <div>

          <Card
  style={{ ...cardStyle, backgroundColor: "#327ae7", position: "relative", overflow: "hidden" }}
  bordered={false}
>
  {/* Floating images in separate larger zones */}
  <img src={img1} alt="Image 1" className="floating-img float1" />
  <img src={img2} alt="Image 2" className="floating-img float2" />
  <img src={img3} alt="Image 3" className="floating-img float3" />

  

  {/* Bottom-centered paragraph */}
  <div className="carousel-card">
    <p className="carousel-card-title">Change The Quality of Your Life</p>
    <p className="carousel-card-description">
      A balanced diet and smart start will fill your life with happiness and joy.
    </p>
  </div>
</Card>





          </div>
          <div>
           <Card
  style={{ ...cardStyle, backgroundColor: "#327ae7", position: "relative", overflow: "hidden" }}
  bordered={false}
>
  {/* Floating images in separate zones */}
  <img src={img4} alt="Image 1" className="floating-img1 float11" />
  <img src={img5} alt="Image 2" className="floating-img1 float21" />
  <img src={img6} alt="Image 3" className="floating-img1 float31" />
  <img src={img7} alt="Image 4" className="floating-img1 float41" />

  {/* Bottom-centered paragraph */}
  <div className="carousel-card">
    <p className="carousel-card-title">Change The Quality of Your Life</p>
    <p className="carousel-card-description">
      A balanced diet and smart start will fill your life with happiness and joy.
    </p>
  </div>
</Card>

          </div>
          <div>
           <Card
  style={{ ...cardStyle, backgroundColor: "#327ae7", position: "relative", overflow: "hidden" }}
  bordered={false}
>
  {/* Floating images in separate larger zones */}
  <img src={img8} alt="Image 1" className="floating-img float1" />
  <img src={img9} alt="Image 2" className="floating-img float2" />
  <img src={img10} alt="Image 3" className="floating-img float3" />

  

  {/* Bottom-centered paragraph */}
  <div className="carousel-card">
    <p className="carousel-card-title">Change The Quality of Your Life</p>
    <p className="carousel-card-description">
      A balanced diet and smart start will fill your life with happiness and joy.
    </p>
  </div>
</Card>
          </div>
        </Carousel>
      </Col>

      {/* Right side */}
      <Col
        xs={24}
        md={12}
        className="right-side"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "center",
          paddingTop: "20px",
        }}
      >
        <div style={{ maxWidth: "400px", textAlign: "center" }}>
          <img
            src={book}
            alt="Background"
            style={{
              width: "20%",
              objectFit: "cover",
              display: "block",
              margin: "0 auto",
            }}
            className="book"
          />
          <h1>Hello Again!</h1>
          <p>
            Welcome everyone to the site, happy to see you guys. Enjoy the next
            level website user-friendly.
          </p>
        </div>

       <div  className="login-container" style={{ maxWidth: "400px", width: "100%" }}>
  <form onSubmit={handleSubmit}>
  

 <div className="mb-3 mt-5 input-icon-wrapper" style={{ position: "relative" }}>
  <input
    type="email"
    className={`form-control login-input ${errors.email ? "is-invalid custom-invalid" : ""}`}
    placeholder="Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    style={{ paddingRight: "40px" }} 
  />
  {!errors.email && (
    <FiAtSign 
      style={{
        position: "absolute",
        right: "10px",
        top: "50%",
        transform: "translateY(-50%)",
        color: "#aaa",
        pointerEvents: "none"
      }}
    />
  )}
</div>


  <div className=" mb-3 input-icon-wrapper" style={{ position: "relative",  }}>
  <input
    type="password"
    className={`form-control login-input ${errors.password ? "is-invalid custom-invalid" : ""}`}
    placeholder="Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    style={{ paddingRight: "40px" }}
  />
  {!errors.password && (
    <FiLock
      style={{
        position: "absolute",
        right: "10px",
        top: "50%",
        transform: "translateY(-50%)",
        color: "#aaa",
        pointerEvents: "none"
      }}
    />
  )}
</div>


  {/* Remember Me + Forgot Password */}
  <div className="d-flex justify-content-between align-items-center mb-3">
    <div className="form-check">
      <input
        className="form-check-input"
        type="checkbox"
        id="rememberMe"
        onChange={(e) => setRememberMe(e.target.checked)}
      />
      <label className="form-check-label" htmlFor="rememberMe">
        Remember Me
      </label>
    </div>
    <div>
      <a href="/recover-password" className="text-decoration-none">
        Forgot Password?
      </a>
    </div>
  </div>

  {/* Submit Button */}
  <button type="submit" className="btn btn-primary w-100 mb-3 submit">
    Login
  </button>

 

  {/* Sign in with Google */}
<button
  type="button"
  className="btn w-100 d-flex align-items-center justify-content-center"
  style={{
    backgroundColor: "#fff",
    border: "1px solid #ddd",
    color: "#555",
    padding: "10px",
    fontWeight: "500",
    borderRadius: "5px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  }}
>
 
  <span style={{ width: "18px", height: "18px", marginRight: "10px", display: "flex", alignItems: "center" }}>
    <svg width="18" height="18" viewBox="0 0 533.5 544.3">
      <path fill="#4285F4" d="M533.5 278.4c0-17.8-1.5-35-4.3-51.7H272v97.8h147.1c-6.3 33.7-25.1 62.3-53.5 81.3v67h86.4c50.7-46.7 80.5-115.6 80.5-194.4z"/>
      <path fill="#34A853" d="M272 544.3c72.6 0 133.6-24 178.1-65.1l-86.4-67c-24 16-54.8 25.5-91.7 25.5-70.7 0-130.6-47.7-152-111.8H33.2v70.5c44.3 87.6 134.6 148.9 238.8 148.9z"/>
      <path fill="#FBBC05" d="M120 320.9c-10.1-30-10.1-62.2 0-92.2v-70.5H33.2c-40.3 78.8-40.3 173.2 0 252l86.8-89.3z"/>
      <path fill="#EA4335" d="M272 107.7c39.5-.6 77.5 14 106.4 40.8l79.8-79.8C404.3 24 343.3 0 272 0 167.8 0 77.5 61.3 33.2 148.9l86.8 70.5c21.4-64.1 81.3-111.7 152-111.7z"/>
    </svg>
  </span>
  Sign in with Google
</button>


</form>

<div className="bottom">
    <p>Don't have an account yet? <span className="signup-link">Sign Up</span></p>
</div>

</div>


      </Col>
    </Row>
  );
};

export default Login;

