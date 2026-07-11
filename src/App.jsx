import { Link, Navigate, Route, Routes, useParams } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SimplePage from "./pages/SimplePage";

function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="featured-text">RAFTAR+ ORIGINAL</p>

        <h1>Stories That Matter</h1>

        <p className="hero-description">
          Watch exclusive documentaries, investigations and stories that
          uncover the truth.
        </p>

        <div className="hero-buttons">
          <Link to="/documentaries" className="watch-button">
            ▶ Watch Now
          </Link>

          <Link to="/about" className="info-button">
            More Information
          </Link>
        </div>
      </div>
    </section>
  );
}

function Documentaries() {
  return (
    <SimplePage
      title="Documentaries"
      description="Explore all documentaries available on Raftar Plus."
    >
      <div className="empty-content-box">
        Documentary cards will appear here after we connect the database.
      </div>
    </SimplePage>
  );
}

function DocumentaryDetails() {
  const { slug } = useParams();

  return (
    <SimplePage
      title="Documentary Details"
      description={`You opened the documentary: ${slug}`}
    >
      <div className="empty-content-box">
        Video, description, category and membership access will appear here.
      </div>
    </SimplePage>
  );
}

function Login() {
  return (
    <SimplePage
      title="Login"
      description="Login to access your Raftar Plus account."
    >
      <div className="form-card">
        <input type="email" placeholder="Email address" />
        <input type="password" placeholder="Password" />
        <button type="button">Login</button>

        <p>
          Do not have an account? <Link to="/register">Create account</Link>
        </p>
      </div>
    </SimplePage>
  );
}

function Register() {
  return (
    <SimplePage
      title="Create Account"
      description="Register to join Raftar Plus."
    >
      <div className="form-card">
        <input type="text" placeholder="Full name" />
        <input type="email" placeholder="Email address" />
        <input type="password" placeholder="Password" />
        <button type="button">Create Account</button>
      </div>
    </SimplePage>
  );
}

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/documentaries" element={<Documentaries />} />

          <Route
            path="/documentaries/:slug"
            element={<DocumentaryDetails />}
          />

          <Route
            path="/categories"
            element={
              <SimplePage
                title="Categories"
                description="Browse documentaries by politics, history, crime, economy and more."
              />
            }
          />

          <Route
            path="/about"
            element={
              <SimplePage
                title="About Raftar Plus"
                description="Learn about our mission, our team and the stories we create."
              />
            }
          />

          <Route
            path="/membership"
            element={
              <SimplePage
                title="Membership"
                description="Choose a membership plan to unlock exclusive content."
              />
            }
          />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route
            path="/contact"
            element={
              <SimplePage
                title="Contact"
                description="Send a message to the Raftar Plus team."
              />
            }
          />

          <Route
            path="/privacy"
            element={
              <SimplePage
                title="Privacy Policy"
                description="Read how Raftar Plus collects and protects user information."
              />
            }
          />

          <Route
            path="/terms"
            element={
              <SimplePage
                title="Terms of Service"
                description="Read the rules and conditions for using Raftar Plus."
              />
            }
          />

          <Route
            path="/admin"
            element={
              <SimplePage
                title="Admin Dashboard"
                description="Manage documentaries, banners, categories and website content."
              />
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;