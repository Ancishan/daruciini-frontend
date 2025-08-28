"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "react-hot-toast";

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    // Function to fetch and update wishlist items
    const updateWishlist = () => {
      try {
        const storedWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
        setWishlistItems(storedWishlist);
      } catch (error) {
        console.error("Failed to parse wishlist from localStorage", error);
        setWishlistItems([]);
      }
    };

    // Initial fetch of wishlist items on component mount
    updateWishlist();

    // Add event listener to update wishlist when the 'wishlistUpdated' event is dispatched
    window.addEventListener('wishlistUpdated', updateWishlist);

    // Cleanup function to remove the event listener when the component unmounts
    return () => {
      window.removeEventListener('wishlistUpdated', updateWishlist);
    };
  }, []); // Empty dependency array means this effect runs only once on mount

  const handleRemoveFromWishlist = (productId) => {
    // Filter out the item to be removed
    const updatedWishlist = wishlistItems.filter((item) => item._id !== productId);
    
    // Update state and local storage
    setWishlistItems(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));

    // Notify the user
    toast.success("পণ্যটি উইশলিস্ট থেকে সরানো হয়েছে!");
    
    // Dispatch a custom event to update the Navbar count and other components
    window.dispatchEvent(new Event('wishlistUpdated'));
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <h2 className="text-3xl font-bold mb-8 text-center text-pink-600-800">আমার উইশলিস্ট</h2>
      
      {wishlistItems.length === 0 ? (
        <div className="text-center p-10 bg-gray-50 rounded-lg shadow-sm">
          <p className="text-xl text-gray-600 mb-4">আপনার উইশলিস্টে কোনো পণ্য নেই।</p>
          <Link href="/">
            <p className="inline-block bg-pink-600 hover:bg-pink-700 text-white font-semibold py-2 px-6 rounded-md transition-colors duration-300">
              কেনাকাটা শুরু করুন
            </p>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItems.map((product) => (
            <div 
              key={product._id} 
              className="flex flex-col rounded-xl p-4 shadow-sm transition-all duration-300 bg-white border border-gray-200"
            >
              <div className="relative aspect-square w-full rounded-lg overflow-hidden mb-4">
                <Image
                  src={product.images[0] || "/placeholder-image.jpg"}
                  alt={product.name}
                  layout="fill"
                  objectFit="cover"
                  className="transition-transform duration-300 hover:scale-105"
                />
              </div>

              <h3 className="text-lg font-semibold text-gray-800 line-clamp-2 mb-2">
                {product.name}
              </h3>
              
              <div className="flex items-center gap-2 mb-4">
                {product.discount > 0 && (
                  <p className="text-gray-500 line-through">৳ {product.price}</p>
                )}
                <p className="text-xl font-bold text-green-600">
                  ৳ {product.discount > 0 
                      ? (product.price - (product.price * product.discount) / 100) 
                      : product.price}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 mt-auto">
                <Link href={`/product/${product._id}`} className="flex-1">
                  <p className="block w-full text-center bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-4 rounded-md transition-colors duration-200">
                    বিস্তারিত দেখুন
                  </p>
                </Link>
                <button
                  onClick={() => handleRemoveFromWishlist(product._id)}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
                >
                  উইশলিস্ট থেকে সরান
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;