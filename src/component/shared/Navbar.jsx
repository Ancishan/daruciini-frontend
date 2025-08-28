// --- Navbar.jsx (Responsive & Clean) ---
"use client";

import Link from "next/link";
<<<<<<< HEAD
import { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { FiShoppingCart, FiHeart } from "react-icons/fi";
import axios from "axios";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [pendingOrdersCount, setPendingOrdersCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0); // New state for wishlist count
  const router = useRouter();
  const pathname = usePathname();

  const categories = [
    { name: "শাড়ি", path: "/sports" },
    { name: "থ্রী পিস", path: "/retro" },
    { name: "টু পিস", path: "/home-kit" },
    { name: "ওয়ান পিস", path: "/player" },
    { name: "টপস", path: "/football-boots" },
  ];

  const categoryDropdownRef = useRef(null);

  // Function to update wishlist count
  const updateWishlistCount = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlistCount(wishlist.length);
  };

  // Effect to set the active category based on the current URL
  useEffect(() => {
    const currentPath = pathname;
    const activeCat = categories.find((cat) => cat.path === currentPath);
    setActiveCategory(activeCat ? activeCat.name : null);

    // Initial fetch of wishlist count
    updateWishlistCount();

    // Add event listener for wishlist updates
    window.addEventListener('wishlistUpdated', updateWishlistCount);
    return () => {
      window.removeEventListener('wishlistUpdated', updateWishlistCount);
    };
  }, [pathname, categories]);

  // Effect to fetch pending orders from the backend
  useEffect(() => {
    const fetchPendingOrders = async () => {
      const guestData = localStorage.getItem("orderFormData");
      let email = null;
      if (guestData) {
        try {
          email = JSON.parse(guestData).email;
        } catch (e) {
          console.error("Failed to parse guest data from local storage", e);
        }
      }

      if (email) {
        try {
          const res = await axios.get(
            `https://daruserver.vercel.app/my-orders?email=${email}`
          );
          if (res.data.success) {
            const pendingOrders = res.data.orders.filter(
              (order) => order.status === "pending"
            );
            setPendingOrdersCount(pendingOrders.length);
          } else {
            setPendingOrdersCount(0);
          }
        } catch (error) {
          setPendingOrdersCount(0);
          console.error("Failed to fetch pending orders", error);
        }
      } else {
        setPendingOrdersCount(0);
      }
    };
    fetchPendingOrders();
  }, []);

  // Effect to handle clicks outside the category dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        categoryDropdownRef.current &&
        !categoryDropdownRef.current.contains(event.target)
      ) {
        setIsCategoryOpen(false);
=======
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { FaSearch, FaShoppingCart, FaSignOutAlt, FaUserAlt } from "react-icons/fa";
import Image from "next/image";

const Navbar = () => {
  const { user, loading, logout } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [orderCount, setOrderCount] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const fetchOrderCount = async () => {
      if (user?.email) {
        try {
          const response = await fetch(`https://dk-server.vercel.app/my-orders-count?email=${user.email}`);
          if (response.ok) {
            const data = await response.json();
            setOrderCount(data.count);
          }
        } catch (error) {
          console.error("Failed to fetch order count:", error);
        }
      } else {
        setOrderCount(0);
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd
      }
    };
    fetchOrderCount();
  }, [user]);

<<<<<<< HEAD
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCategoryClick = (categoryPath) => {
    router.push(categoryPath);
    setIsCategoryOpen(false);
    setIsMenuOpen(false);
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300`}
      style={{ backgroundColor: "#4A2C59" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" onClick={() => setActiveCategory(null)}>
              <h1
                className="text-2xl sm:text-3xl font-bold tracking-wide"
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  background: "linear-gradient(90deg, #E91E63, #F8BBD0)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  letterSpacing: "1px",
                }}
              >
                দারুচিনি
              </h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Categories Dropdown */}
            <div className="relative" ref={categoryDropdownRef}>
              <button
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                className={`text-sm font-semibold uppercase tracking-wide flex items-center transition duration-300 ${
                  activeCategory
                    ? "text-pink-300"
                    : "text-gray-200 hover:text-pink-300"
                }`}
              >
                Categories
                <svg
                  className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                    isCategoryOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {isCategoryOpen && (
                <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
                  {categories.map((category) => (
                    <Link
                      key={category.path}
                      href={category.path}
                      onClick={() => handleCategoryClick(category.path)}
                      className={`block px-4 py-2 text-sm ${
                        activeCategory === category.name
                          ? "bg-purple-100 text-purple-700"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-5 text-gray-200">
              {/* Wishlist with count badge */}
              <div className="relative">
                <Link href="/wishlist">
                  <FiHeart size={22} className="hover:text-pink-300 transition" />
                </Link>
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 inline-flex items-center justify-center h-5 w-5 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                    {wishlistCount}
                  </span>
                )}
              </div>
              {/* Shopping Cart with pending orders badge */}
              <div className="relative">
                <Link href="/my-orders">
                  <FiShoppingCart
                    size={22}
                    className="hover:text-pink-300 transition"
                  />
                </Link>
                {pendingOrdersCount > 0 && (
                  <span className="absolute -top-1 -right-1 inline-flex items-center justify-center h-5 w-5 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                    {pendingOrdersCount}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Icons + Menu Button */}
          <div className="flex items-center space-x-4 md:hidden">
            {/* Wishlist with count badge (mobile) */}
            <div className="relative">
              <Link href="/wishlist">
                <FiHeart size={22} className="text-gray-200 hover:text-pink-300" />
              </Link>
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center h-5 w-5 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                  {wishlistCount}
                </span>
              )}
            </div>
            {/* Shopping Cart with pending orders badge (mobile) */}
            <div className="relative">
              <Link href="/my-orders">
                <FiShoppingCart
                  size={22}
                  className="text-gray-200 hover:text-pink-300"
                />
              </Link>
              {pendingOrdersCount > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center h-5 w-5 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                  {pendingOrdersCount}
                </span>
              )}
            </div>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-200 hover:text-pink-400 focus:outline-none"
            >
              {!isMenuOpen ? (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden ${isMenuOpen ? "block" : "hidden"}`} style={{ backgroundColor: "#4A2C59" }}>
        <div className="px-4 py-4 space-y-3">
          {/* Wishlist link in mobile menu */}
          <Link
            href="/wishlist"
            className="block px-3 py-2 rounded-md text-sm text-gray-200 hover:text-pink-300"
            onClick={() => setIsMenuOpen(false)}
          >
            Wishlist ({wishlistCount})
          </Link>
          {/* My Orders link in mobile menu */}
          <Link
            href="/my-orders"
            className="block px-3 py-2 rounded-md text-sm text-gray-200 hover:text-pink-300"
            onClick={() => setIsMenuOpen(false)}
          >
            My Orders ({pendingOrdersCount})
          </Link>

          {/* Categories Section */}
          <div>
            <h3 className="text-gray-200 font-medium uppercase">Categories</h3>
            <div className="mt-2 space-y-2">
              {categories.map((category) => (
                <Link
                  key={category.path}
                  href={category.path}
                  className={`block px-3 py-2 rounded-md text-sm ${
                    activeCategory === category.name
                      ? "bg-purple-100 text-purple-700"
                      : "text-gray-200 hover:text-pink-300"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
=======
  const handleLogout = async () => {
    try {
      await logout();
      alert("Logout successful");
      setOrderCount(0);
    } catch (error) {
      console.error("Logout failed:", error);
      alert("Logout failed, try again.");
    }
  };

  const handleSearch = () => {
    if (searchTerm.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchTerm)}`);
      setSearchTerm("");
      setShowMobileSearch(false);
    }
  };

  if (loading) {
    return (
      <nav className="fixed w-full z-50 bg-white dark:bg-gray-900 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <span className="text-gray-500">Loading...</span>
        </div>
      </nav>
    );
  }

  return (
    <nav className="fixed w-full z-50 bg-white dark:bg-gray-900 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.jpg"
            alt="DK Gadget's Hub"
            width={120}
            height={40}
            className="h-10 object-contain md:h-16"
          />
        </Link>

        {/* Desktop Search */}
        <div className="hidden md:flex items-center gap-2 flex-1 justify-center mx-4">
          <input
            type="text"
            placeholder="প্রোডাক্টের নাম লিখুন..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="w-full max-w-lg p-2 border rounded-md"
          />
          <button
            onClick={handleSearch}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded"
          >
            খুঁজুন
          </button>
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-4">
          {/* Search toggle for mobile */}
          <button
            onClick={() => setShowMobileSearch((prev) => !prev)}
            className="md:hidden text-gray-900 dark:text-white"
            aria-label="Toggle search"
          >
            <FaSearch className="text-xl" />
          </button>

          {/* Cart */}
          <Link href="/my-orders" className="relative text-gray-900 dark:text-white" title="My Orders">
            <FaShoppingCart className="text-2xl md:text-3xl" />
            {user && orderCount > 0 && (
              <span className="absolute -top-1 -right-2 text-xs bg-red-600 text-white px-1.5 py-0.5 rounded-full">
                {orderCount}
              </span>
            )}
          </Link>

          {/* Login/Logout */}
          {!user ? (
            <Link href="/login" className="text-gray-900 dark:text-white" aria-label="Login">
              <FaUserAlt className="text-xl md:text-2xl" />
            </Link>
          ) : (
            <button onClick={handleLogout} className="text-gray-900 dark:text-white" title="Logout">
              <FaSignOutAlt className="text-xl md:text-2xl" />
            </button>
          )}
        </div>
      </div>

      {/* Mobile Search Field */}
      {showMobileSearch && (
        <div className="md:hidden px-4 py-2 bg-white dark:bg-gray-900 border-t border-gray-200">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search product..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="flex-1 p-2 border rounded"
            />
            <button
              onClick={handleSearch}
              className="bg-indigo-600 text-white px-4 py-2 rounded"
            >
              খুঁজুন
            </button>
          </div>
        </div>
      )}
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd
    </nav>
  );
};

export default Navbar;