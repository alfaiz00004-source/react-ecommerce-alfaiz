import CommonButton from "../common/Button";
// components/layout/Navbar.jsx
import {
  ShoppingCart,
  User,
  Search,
  Menu,
  X,
  Shirt,
  Heart
  
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import {WishlistContext} from "../../context/WishlistContext"
import UserDropdown from "../user/UserDropdown";


export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart} = useContext(CartContext);
  const {wishlist} = useContext(WishlistContext)
  const [profileOpen,setProfileOpen] = useState(false)
  const totalCarts = cart.reduce((total,item) => total + item.quantity, 0)

  const wishlistCount = wishlist.length

  const closeUserMenu = () => {
    setProfileOpen(false)
  }



  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="sticky top-0 z-50 w-full bg-white shadow-md">
        <div className="max-w-7xl mx-auto md:px-6  px-4 py-4 flex items-center justify-between gap-6">

          {/* Mobile Menu Button */}
          <CommonButton
            className="md:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </CommonButton>

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 text-2xl font-bold text-gray-800"
          >
            <Shirt size={28} />
            MyShop
          </Link>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
  <li><Link to="/" className="hover:text-blue-600">Home</Link></li>
  <li><Link to="/products" className="hover:text-blue-600">Products</Link></li>
  
  <li><Link to="/checkout" className="hover:text-blue-600">Checkout</Link></li>
</ul>



          {/* Actions */}
          <div className="flex items-center gap-5">
            <Link to="/search">
            <CommonButton aria-label="Search">
              <Search size={20} />
            </CommonButton>
            </Link>

            <Link to="/cart">
  <CommonButton aria-label="Cart" className="relative">
    <ShoppingCart size={20} />
   {totalCarts>0 &&(
    <span className="absolute -top-2 -right-2 text-xs bg-red-500 text-white rounded-full px-1">
      {totalCarts}
    </span>
    )}
  </CommonButton>
</Link>

          <Link to="/account/wishlist">
            <CommonButton aria-label="Heart" className="relative">
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="bg-red-500 absolute -top-2 -right-2 text-xs text-white rounded-full px-1 ">
                  {wishlistCount}
                </span>
              )}
            </CommonButton>
          </Link>

            <CommonButton onClick={() => setProfileOpen(true)} 
            aria-label="User">
              <User size={20} />
            </CommonButton>
          </div>
        </div>
      </nav>

      {/* ================= MOBILE DRAWER ================= */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 flex items-center justify-between">
          <span className="text-lg font-semibold">Menu</span>
          <CommonButton onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <X size={22} />
          </CommonButton>
        </div>

        <ul className="flex flex-col gap-6 px-6 text-gray-700 font-medium">
  <li><Link to="/" onClick={()=>setMenuOpen(false)}>Home</Link></li>
  <li><Link to="/products" onClick={()=>setMenuOpen(false)}>Products</Link></li>
 
  <li><Link to="/checkout" onClick={()=>setMenuOpen(false)}>Checkout</Link></li>
</ul>


      </div>


      {/* ================= USER DROPDOWN =========== */}
      <div className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50 tansform transition-transform duration-300
      ${profileOpen?"translate-x-0" : "translate-x-full"}
        `}>
          <div className="p-6 flex items-center justify-between">
          <span className="text-lg font-semibold">User</span>
          <CommonButton onClick={() => setProfileOpen(false)} aria-label="Close user">
            <X size={22} />
          </CommonButton>
        </div>

        <UserDropdown 
        closeUserMenu={closeUserMenu}/>

        </div>

      {/* ================= OVERLAY ================= */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setMenuOpen(false)}
        />
      )}
      {profileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setProfileOpen(false)}
        />
      )}
    </>
  );
}