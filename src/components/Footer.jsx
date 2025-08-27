import React from "react";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-4">
      <div className="container text-center">
        
        {/* Brand */}
        <h5 className="fw-bold mb-2">BuyNest</h5>

        {/* Social */}
        <div className="d-flex justify-content-center gap-4 fs-5 mb-2">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-light">
            <FaFacebook />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-light">
            <FaTwitter />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-light">
            <FaInstagram />
          </a>
        </div>

        {/* Copy */}
        <p className=" small mb-0">
          &copy; {new Date().getFullYear()} BuyNest. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
