import React from "react";

const Footer = () => {
  return (
    <div>
      <footer className="bg-white border-t border-gray-200">
        <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-gray-800">
          <div>
            <h3 className="font-bold text-green-600 mb-3">MovieVerse </h3>
            <p className="text-sm">
              Your ultimate destination for cutting-edge gadgets!
            </p>
            <div className="flex space-x-3 mt-3">
              {/* Payment Icons */}
              <img
                src="https://img.icons8.com/color/48/000000/visa.png"
                alt="Visa"
                className="h-6"
              />
              <img
                src="https://img.icons8.com/color/48/000000/mastercard.png"
                alt="Mastercard"
                className="h-6"
              />
              <img
                src="https://img.icons8.com/color/48/000000/paypal.png"
                alt="Paypal"
                className="h-6"
              />
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Shopping</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href=""
                  className="hover:text-green-600 transition duration-200"
                >
                  Computer Store
                </a>
              </li>
              <li>
                <a
                  href=""
                  className="hover:text-green-600 transition duration-200"
                >
                  Laptop Store
                </a>
              </li>
              <li>
                <a
                  href=""
                  className="hover:text-green-600 transition duration-200"
                >
                  Accessories
                </a>
              </li>
              <li>
                <a
                  href=""
                  className="hover:text-green-600 transition duration-200"
                >
                  Sales & Discount
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Experience</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href=""
                  className="hover:text-green-600 transition duration-200"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href=""
                  className="hover:text-green-600 transition duration-200"
                >
                  Payment Method
                </a>
              </li>
              <li>
                <a
                  href=""
                  className="hover:text-green-600 transition duration-200"
                >
                  Delivery
                </a>
              </li>
              <li>
                <a
                  href=""
                  className="hover:text-green-600 transition duration-200"
                >
                  Return & Exchange
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Newsletter</h3>
            <p className="text-sm mb-2">
              Get updates about new arrivals and offers!
            </p>
            <input
              type="email"
              placeholder="Your email"
              className="w-full p-2 mb-3 border border-gray-300 rounded bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition duration-300">
              Subscribe
            </button>
          </div>
        </div>

        <div className="border-t border-gray-200 text-center text-gray-600 text-sm py-4">
          Design and Code by <strong>Shop</strong> © 2025
        </div>
      </footer>
    </div>
  );
};

export default Footer;
