import CommonButton from "../common/Button";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function UserDropdown({ closeUserMenu }) {
  const {isAuthenticated,logout} = useContext(AuthContext);
  return (
    <div className="absolute right-4 mt-3 w-56 bg-white border border-gray-200 rounded-xl shadow-lg p-3 space-y-3 z-10000">
      
      {/* Account Section */}
      {isAuthenticated && (
      <div>
        <p className="text-xs text-gray-400 px-3 mb-2 uppercase tracking-wide">
          Account
        </p>

        <ul className="flex flex-col text-sm font-medium">
          <li>
            <Link
              to="/account/profile"
              onClick={closeUserMenu}
              className="block px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              My Profile
            </Link>
          </li>

          <li>
            <Link
              to="/account/orders"
              onClick={closeUserMenu}
              className="block px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              My Orders
            </Link>
          </li>

          <li>
            <CommonButton
              onClick={() => {
                closeUserMenu();
                logout();
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors duration-200"
            >
              Logout
            </CommonButton>
          </li>
        </ul>
      </div>
      )}

      {/* Divider */}
      {!isAuthenticated && (
        <div>
        <p className="text-xs text-gray-400 px-3 mb-2 uppercase tracking-wide">
          Guest
        </p>

        <ul className="flex flex-col text-sm font-medium">
          <li>
            <Link
              to="/login"
              onClick={closeUserMenu}
              className="block px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              Login
            </Link>
          </li>

          <li>
            <Link
              to="/register"
              onClick={closeUserMenu}
              className="block px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              Register
            </Link>
          </li>
        </ul>
        </div>
        )}
      </div>
      
    
  );
}


