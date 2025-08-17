// Home.js
import React from "react";
import { Link } from "react-router-dom";
import train1 from "./assets/train1.jpg";
import train2 from "./assets/train2.jpg";
import train3 from "./assets/train3.jpg";



const Home = () => {
  return (
    <div>
      {/* Carousel Section */}
      <div id="trainCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#trainCarousel" data-bs-slide-to="0" className="active" aria-current="true"></button>
          <button type="button" data-bs-target="#trainCarousel" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#trainCarousel" data-bs-slide-to="2"></button>
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active">
            {/* <img
              src="https://images.pexels.com/photos/236060/pexels-photo-236060.jpeg"
              className="d-block w-100"
              alt="Train 1"
              style={{ height: "450px", objectFit: "cover" }}
            /> */}
            <img src={train1} className="d-block w-100" alt="Train 1" />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
              <h3>Seamless Railway Booking</h3>
              <p>Book your tickets anytime, anywhere 🚆</p>
            </div>
          </div>
          <div className="carousel-item">
            {/* <img
              src="https://images.pexels.com/photos/730778/pexels-photo-730778.jpeg"
              className="d-block w-100"
              alt="Train 2"
              style={{ height: "450px", objectFit: "cover" }}
            /> */}
            <img src={train2} className="d-block w-100" alt="Train 2" />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
              <h3>Manage Your Journey</h3>
              <p>Easy ticket cancellation & modifications 📍</p>
            </div>
          </div>
          <div className="carousel-item">
            {/* <img
              src="https://images.pexels.com/photos/730778/pexels-photo-730778.jpeg"
              className="d-block w-100"
              alt="Train 2"
              style={{ height: "450px", objectFit: "cover" }}
            /> */}
            <img src={train3} className="d-block w-100" alt="Train 1" />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
              <h3>Manage Your Journey</h3>
              <p>Easy ticket cancellation & modifications 📍</p>
            </div>
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#trainCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#trainCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* Hero Section */}
      <div className="container mt-5">
        <div className="text-center p-5 bg-light rounded shadow">
          <h1 className="fw-bold text-primary">Welcome to Railway Reservation System 🚆</h1>
          <p className="lead mt-3">Book, manage, and track your railway tickets with ease.</p>
          <a href="#services" className="btn btn-primary btn-lg mt-3">Get Started</a>
        </div>

        {/* Services Section */}
        <div className="row mt-5" id="services">
          <h2 className="text-center mb-4">Our Services</h2>
          <div className="col-md-4">
            <div className="card shadow-sm p-3 text-center h-100">
              <h4 className="text-success">🎟 Book Tickets</h4>
              <p>Easily search for trains and book your tickets online.</p>
              <Link to="/book-ticket" className="btn btn-outline-success btn-sm">Book Now</Link>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3 text-center h-100">
              <h4 className="text-danger">❌ Cancel Tickets</h4>
              <p>Cancel tickets before approval and get instant updates.</p>
              <Link to="/cancel-ticket" className="btn btn-outline-danger btn-sm">Cancel Ticket</Link>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3 text-center h-100">
              <h4 className="text-info">📍 Ticket Status</h4>
              <p>Check the live status of your booked tickets anytime.</p>
              <Link to="/ticket-status" className="btn btn-outline-info btn-sm">Check Status</Link>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="mt-5 p-4 bg-white shadow rounded text-center" id="about">
          <h3 className="mb-3">About Us</h3>
          <p>
            Our Railway Reservation System is built to make travel booking simple, secure, and efficient.  
            With our platform, passengers can book tickets from the comfort of their home, cancel or modify bookings, and track live train updates.  
          </p>
          <p>
            🚄 <strong>Our Mission:</strong> To provide a seamless railway reservation experience with modern digital solutions.  
          </p>
          <p>
            🌍 <strong>Our Vision:</strong> To connect people across cities with the power of technology, making railway journeys smoother and more enjoyable.  
          </p>
          <p>
            🔑 <strong>Key Features:</strong> Online booking, hassle-free cancellations, profile management, and admin tools for managing trains and schedules.  
          </p>
        </div>

        {/* Contact Us Section */}
        <div className="mt-5 p-4 bg-light shadow rounded" id="contact">
          <h3 className="text-center mb-3">Contact Us</h3>
          <div className="row">
            <div className="col-md-6">
              <h5>📍 Address</h5>
              <p>123 Railway Street, New Delhi, India</p>
              <h5>📞 Phone</h5>
              <p>+91 9876543210</p>
              <h5>📧 Email</h5>
              <p>support@railwayreservation.com</p>
            </div>
            <div className="col-md-6">
              <form>
                <div className="mb-3">
                  <input type="text" className="form-control" placeholder="Your Name" required />
                </div>
                <div className="mb-3">
                  <input type="email" className="form-control" placeholder="Your Email" required />
                </div>
                <div className="mb-3">
                  <textarea className="form-control" rows="4" placeholder="Your Message" required></textarea>
                </div>
                <button className="btn btn-primary w-100">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-primary text-white text-center mt-5 p-3">
        <p className="mb-0">
          © {new Date().getFullYear()} Railway Reservation System | Built with ❤️ by Ritesh Kumar
        </p>
        <a href="#about" className="text-white mx-2">About</a> |
        <a href="#services" className="text-white mx-2">Services</a> |
        <a href="#contact" className="text-white mx-2">Contact</a>
      </footer>
    </div>
  );
};

export default Home;
