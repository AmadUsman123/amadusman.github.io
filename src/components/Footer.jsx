import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div>
        <h2>RAFTAR+</h2>
        <p>Documentaries, investigations and stories that matter.</p>
      </div>

      <div className="footer-links">
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/privacy">Privacy Policy</Link>
        <Link to="/terms">Terms of Service</Link>
        <Link to="/admin">Admin</Link>
      </div>

      <p className="copyright">
        © 2026 Raftar Plus. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;