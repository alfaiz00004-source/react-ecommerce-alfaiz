import { Link, useLocation } from "react-router-dom";

export default function Footer() {
  const { pathname } = useLocation();
  const hideOnAuthPages = pathname === "/login" || pathname === "/register";

  if (hideOnAuthPages) {
    return null;
  }

  return (
    <footer className="mt-16 border-t bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-3">
          <h3 className="text-xl font-bold text-gray-900">MyShop</h3>
          <p className="text-sm text-gray-600 max-w-xs">
            Premium everyday products with a simple and secure shopping experience.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>
              <Link to="/" className="hover:text-orange-600 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-orange-600 transition">
                Products
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-orange-600 transition">
                Cart
              </Link>
            </li>
            <li>
              <Link to="/account/profile" className="hover:text-orange-600 transition">
                My Account
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">
            Contact
          </h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>support@myshop.com</li>
            <li>+91 98765 43210</li>
            <li>Mon - Sat, 10:00 AM - 7:00 PM</li>
          </ul>
        </div>
      </div>

      <div className="border-t">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 text-xs text-gray-500 flex flex-col md:flex-row gap-2 md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} MyShop. All rights reserved.</p>
          <p>Built with React + Tailwind</p>
        </div>
      </div>
    </footer>
  );
}
