"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FiHeart } from "react-icons/fi";
import { toast } from "react-hot-toast";

const ProductCard = ({ product }) => {
<<<<<<< HEAD
  const { name, model, price, discount, images = [], _id } = product;
=======
  const { name, model, price, discount, stock, image, _id } = product;
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd
  const router = useRouter();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Check if the product is already in the wishlist on component mount
  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const isAdded = wishlist.some((item) => item._id === _id);
    setIsWishlisted(isAdded);
  }, [_id]);

  const handleViewDetails = () => {
    router.push(`/product/${_id}`);
  };

<<<<<<< HEAD
  const toggleWishlist = (e) => {
    e.stopPropagation(); // Prevent card click
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    let newWishlist;

    if (isWishlisted) {
      // Remove from wishlist
      newWishlist = wishlist.filter((item) => item._id !== _id);
      toast.success("পণ্যটি উইশলিস্ট থেকে সরানো হয়েছে!");
    } else {
      // Add to wishlist
      newWishlist = [...wishlist, product];
      toast.success("পণ্যটি উইশলিস্টে যুক্ত করা হয়েছে!");
    }

    localStorage.setItem("wishlist", JSON.stringify(newWishlist));
    setIsWishlisted(!isWishlisted);

    // Dispatch a custom event to notify the Navbar about the change
    window.dispatchEvent(new Event('wishlistUpdated'));
  };

=======
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd
  const discountedPrice =
    discount > 0 ? price - (price * discount) / 100 : price;

  return (
    <div
      onClick={handleViewDetails}
<<<<<<< HEAD
      className="flex flex-col justify-between rounded-xl p-3 sm:p-4 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.01] group bg-white dark:bg-gray-900 cursor-pointer relative"
      style={{
        borderWidth: "2px",
        borderStyle: "dashed",
        borderColor: "hotpink",
      }}
    >
      <div>
        {/* Wishlist Button */}
        <button
          onClick={toggleWishlist}
          className="absolute top-5 right-5 z-10 p-2 rounded-full bg-white/70 backdrop-blur-sm hover:bg-white transition-colors duration-200"
          aria-label="Add to wishlist"
        >
          <FiHeart
            size={22}
            className={isWishlisted ? "text-red-500" : "text-gray-400"}
=======
      className="flex flex-col justify-between border border-gray-200 dark:border-gray-700 rounded-xl p-3 sm:p-4 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.01] group bg-white dark:bg-gray-900 cursor-pointer"
    >
      <div>
        <div className="relative overflow-hidden rounded-lg aspect-square mb-3">
          <Image
            src={imgSrc}
            alt={name}
            width={500}
            height={500}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImgSrc("/placeholder-image.jpg")}
            loading="lazy"
            quality={75}
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd
          />
        </button>

        {/* Main Image */}
        <div className="relative overflow-hidden rounded-lg aspect-square mb-3">
          {images.length > 0 ? (
            <Image
              src={images[currentImageIndex]}
              alt={name}
              width={500}
              height={500}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={(e) => (e.target.src = "/placeholder-image.jpg")}
            />
          ) : (
            <Image
              src="/placeholder-image.jpg"
              alt={name}
              width={500}
              height={500}
              className="w-full h-full object-cover"
            />
          )}
        </div>
<<<<<<< HEAD

        {/* Small Thumbnails */}
        {images.length > 1 && (
          <div className="flex gap-2 mb-3 overflow-x-auto">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Thumbnail ${index + 1}`}
                className={`w-14 h-14 object-cover rounded-md border cursor-pointer ${
                  index === currentImageIndex
                    ? "border-pink-500"
                    : "border-gray-300"
                }`}
                onClick={(e) => {
                  e.stopPropagation(); // Card click block
                  setCurrentImageIndex(index);
                }}
              />
            ))}
          </div>
        )}

        <h3 className="text-base sm:text-lg font-semibold sm:font-bold text-gray-800 dark:text-gray-100 group-hover:text-pink-600 transition-colors line-clamp-2">
=======
        <h3 className="text-base sm:text-lg font-semibold sm:font-bold text-gray-800 dark:text-gray-100 group-hover:text-blue-600 transition-colors line-clamp-2">
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd
          {name}
        </h3>
        <div className="mt-2 space-y-1 text-sm sm:text-base">
          {model && (
<<<<<<< HEAD
            <p className="text-gray-700 dark:text-gray-300">
              সাইজ: <span className="font-medium">{model}</span>
=======
            // The model and stock information are now displayed in the same line
            <p className="text-black font-black dark:text-white">
              Model: <span className="font-medium pr-3">{model}</span>
              {" | "}
              {stock > 0 ? (
                <span className="font-semibold text-black pl-2 dark:text-white">
                  In Stock - {stock}
                </span>
              ) : (
                <span className="font-bold text-red-600 dark:text-red-400">
                  Sold Out
                </span>
              )}
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd
            </p>
          )}
          <div className="flex items-center flex-wrap gap-2">
            <p
              className={`font-semibold ${
                discount > 0
                  ? "text-gray-500 dark:text-gray-400 line-through"
                  : "text-gray-900 dark:text-white"
              }`}
            >
              ৳ {price}
            </p>
            {discount > 0 && (
              <p className="font-semibold text-black dark:text-white">
                ৳ {discountedPrice}
              </p>
            )}
          </div>
          {discount > 0 && (
<<<<<<< HEAD
            <p className="text-sm text-green-700 dark:text-green-300 font-medium">
              ডিসকাউন্ট: <span className="font-semibold">{discount}%</span>
=======
            <p className="text-sm text-black dark:text-white font-medium">
              Discount: <span className="font-semibold">{discount}%</span>
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd
            </p>
          )}
          <>
            {discount > 0 && (
              <p className="text-sm text-blue-700 dark:text-blue-300 font-medium">
                অনলাইনে অর্ডার করে {discount}% ছাড়ে আপনি{" "}
              {((price * discount) / 100).toFixed(2)} টাকা সাশ্রয় করছেন
              </p>
            )}
          </>
        </div>
      </div>

<<<<<<< HEAD
      <div className="mt-4 w-full px-4 py-2 text-sm sm:text-base bg-pink-600 text-white rounded-lg transition-colors duration-300 shadow-sm dark:bg-pink-700 text-center">
        অর্ডার করুন
=======
      <div className="mt-4 w-full px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-base bg-neutral-200 dark:bg-neutral-700 text-gray-800 dark:text-gray-100 rounded-lg transition-colors duration-300 shadow-sm text-center">
        বিস্তারিত দেখুন
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd
      </div>
    </div>
  );
};

export default ProductCard;