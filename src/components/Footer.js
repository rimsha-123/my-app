import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  const isLoggedIn = true;
  const [activeModal, setActiveModal] = useState(null);

  const closeModal = () => setActiveModal(null);

  return (
    <>
      <footer className="bg-black">
        <div className="bg-black text-white grid grid-cols-1 md:grid-cols-4 gap-6 px-20 py-10">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold mb-3">StyleNest</h3>
            <p className="text-sm">Subscribe</p>
            <p className="text-xs mt-1">Get 10% off your first order</p>
            <div className="mt-3 flex items-center border rounded px-2 py-1 bg-white">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 text-sm outline-none bg-transparent text-black"
              />
              <img
                src="/fronted/images/icon-send.png"
                alt="send"
                className="w-5 h-5"
              />
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-md font-semibold mb-3">Support</h4>
            <p className="text-sm">Karachi, Pakistan</p>
            <p className="text-sm">StyleNest@gmail.com</p>
            <p className="text-sm">92-000000000</p>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-md font-semibold mb-2">Account</h4>
            <ul className="space-y-1 text-sm">
              <li>
                <Link to={isLoggedIn ? "/myprofile" : "/login"}>My Account</Link>
              </li>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/">Register</Link></li>
              <li><Link to="/cart">Cart</Link></li>
              {/* <li><Link to="/wishlist">Wishlist</Link></li> */}
              <li><Link to="/shop">Shop</Link></li>
            </ul>
          </div>

          {/* Quick Links + Social Icons */}
          <div>
            <h4 className="text-md font-semibold mb-2">Quick Links</h4>
            <ul className="space-y-1 text-sm">
              <li>
                <button onClick={() => setActiveModal('privacy')} className="hover:underline">Privacy Policy</button>
              </li>
              <li>
                <button onClick={() => setActiveModal('terms')} className="hover:underline">Terms Of Use</button>
              </li>
              <li>
                <button onClick={() => setActiveModal('faq')} className="hover:underline">FAQ</button>
              </li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>

            {/* Social Media Icons */}
            <div className="flex gap-4 mt-6 text-white text-lg">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <FaFacebookF className="hover:text-gray-400 cursor-pointer" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <FaTwitter className="hover:text-gray-400 cursor-pointer" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <FaInstagram className="hover:text-gray-400 cursor-pointer" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn className="hover:text-gray-400 cursor-pointer" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal */}
      {activeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white text-black rounded-lg p-6 max-w-lg w-full relative">
            <button
              onClick={closeModal}
              className="absolute top-2 right-3 text-xl font-bold"
            >
              &times;
            </button>

            {activeModal === 'privacy' && (
              <>
                <h2 className="text-xl font-semibold mb-4">Privacy Policy</h2>
                <p className="mb-2">We collect your data only to process orders and improve our service.</p>
                <p className="mb-2">Your personal info is secure and never shared with third parties.</p>
                <p className="mb-2">We follow strict data protection standards.</p>
              </>
            )}

            {activeModal === 'terms' && (
              <>
                <h2 className="text-xl font-semibold mb-4">Terms of Use</h2>
                <p className="mb-2">By using StyleNest, you agree to our terms and conditions.</p>
                <p className="mb-2">All orders are subject to availability and verification.</p>
                <p className="mb-2">We reserve the right to update our terms anytime.</p>
              </>
            )}

            {activeModal === 'faq' && (
              <>
                <h2 className="text-xl font-semibold mb-4">Frequently Asked Questions</h2>
                <p className="mb-2"><strong>Q1:</strong> How can I track my order?</p>
                <p className="mb-2">You will receive a tracking number via email after shipping.</p>

                <p className="mb-2"><strong>Q2:</strong> Do you offer international shipping?</p>
                <p className="mb-2">Currently, we only deliver within Pakistan.</p>

                <p className="mb-2"><strong>Q3:</strong> What is your return policy?</p>
                <p className="mb-2">We accept returns within 7 days if the item is unused and in original packaging.</p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
