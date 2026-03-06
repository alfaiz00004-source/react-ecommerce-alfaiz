import { NavLink } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { useContext } from "react";


function AccountSidebar() {
  const {logout,user} = useContext(AuthContext);
  const baseItemClass =
    "block px-4 py-2 rounded-lg transition cursor-pointer";

  return (
    <aside className="border-b md:border-b-0 md:border-r p-6">
      <div className="flex flex-col items-center text-center mb-8">
        <div className="w-24 h-24 bg-orange-400 rounded-full mb-4" />
        <h2 className="text-xl font-semibold">{user.name}</h2>
        <p className="text-sm text-gray-500">{user.email}</p>
      </div>

      <ul className="flex md:flex-col gap-3 overflow-x-auto md:overflow-visible text-sm font-medium">
        <li>
          <NavLink
            to="/account/profile"
            className={({ isActive }) =>
              `${baseItemClass} ${isActive ? "bg-orange-100 text-orange-600" : "hover:bg-gray-100"}`
            }
          >
            Profile
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/account/orders"
            className={({ isActive }) =>
              `${baseItemClass} ${isActive ? "bg-orange-100 text-orange-600" : "hover:bg-gray-100"}`
            }
          >
            My Orders
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/account/address"
            className={({ isActive }) =>
              `${baseItemClass} ${isActive ? "bg-orange-100 text-orange-600" : "hover:bg-gray-100"}`
            }
          >
            Address
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/account/wishlist"
            className={({ isActive }) =>
              `${baseItemClass} ${isActive ? "bg-orange-100 text-orange-600" : "hover:bg-gray-100"}`
            }
          >
            Wishlist
          </NavLink>
        </li>
        <li
        onClick={()=> logout()} 
        className="px-4 py-2 rounded-lg text-red-500 hover:bg-red-50 hover:text-red-600 transition cursor-pointer">
          Logout
        </li>
      </ul>
    </aside>
  );
}

export default AccountSidebar;
