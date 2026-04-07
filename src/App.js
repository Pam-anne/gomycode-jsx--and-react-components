import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";
import "bootstrap/dist/css/bootstrap.min.css";

// Change or leave empty ""
const firstName = "Pamela";

function App() {
  return (
    <div className="app-shell">
      <Container>
        <div className="hero-banner">
          <p className="hero-tagline">Exclusive collection</p>
          <h1 className="hero-title">Product Showcase</h1>
          <p className="hero-description">
            Discover premium products crafted for modern lifestyles, designed with polished details and thoughtful motion.
          </p>
        </div>

        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={8} lg={6}>
            <Card className="product-card mb-5">
              <Image />
              <Card.Body className="product-card-body">
                <Name />
                <hr className="product-divider" />
                <Price />
                <Description />
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={8} lg={6}>
            <Card className="profile-card">
              <h2 className="profile-title">
                {firstName ? (
                  <span className="name-gradient">Hello, {firstName}! 👋</span>
                ) : (
                  "Hello, there! 👋"
                )}
              </h2>
              <p className="profile-text">Welcome to your personalized shopping experience.</p>
              {firstName && (
                <div className="profile-avatar-wrap">
                  <div className="avatar-border">
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=faces"
                      alt={`${firstName}'s avatar`}
                      className="profile-avatar"
                    />
                    <span className="online-dot"></span>
                  </div>
                  <p className="profile-subtext">Premium Member since 2024</p>
                </div>
              )}
            </Card>
          </Col>
        </Row>

        <footer className="footer-text">
          © 2024 Premium Products. All rights reserved.
        </footer>
      </Container>
    </div>
  );
}

export default App;
