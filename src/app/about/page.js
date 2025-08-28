"use client";

const AboutPage = () => {
  return (
    <div className="pt-20 px-4 md:px-10 lg:px-20 bg-gradient-to-tr from-pink-50 via-rose-50 to-purple-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
<<<<<<< HEAD
        <h1 className="text-4xl md:text-5xl font-extrabold text-rose-700 text-center mb-6">
          আমাদের সম্পর্কে
=======
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 text-center mb-6">
          About Dk-Gadgets-hub 
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd
        </h1>

        {/* Introduction */}
        <p className="text-gray-700 text-lg md:text-xl leading-relaxed text-center mb-10">
<<<<<<< HEAD
          <strong>দারুচিনি</strong> — নারীদের জন্য একটি বিশ্বস্ত অনলাইন পোশাকের দোকান।
          এখানে আপনি পাবেন সর্বশেষ ট্রেন্ড, মানসম্মত ফ্যাশন, এবং সাশ্রয়ী দামের 
          অসাধারণ কালেকশন, যা আপনার স্টাইলকে করবে আরও অনন্য ও আকর্ষণীয়।
        </p>

        {/* Who We Are Section */}
        <div className="bg-white/80 p-8 rounded-xl shadow-lg backdrop-blur-sm">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
            আমরা কারা
          </h2>
          <p className="text-gray-700 leading-relaxed text-base md:text-lg">
            আমরা বিশেষভাবে নারীদের জন্য আধুনিক ও স্টাইলিশ পোশাকের সংগ্রহ 
            তৈরি করি। আমাদের টিম দেশীয় ও আন্তর্জাতিক মানের পোশাক বেছে 
            আনে, যাতে আপনি আপনার প্রতিদিনের স্টাইল অথবা বিশেষ মুহূর্তের 
            জন্য সেরা পোশাক খুঁজে পান।  
            আমাদের লক্ষ্য — ফ্যাশনকে সবার জন্য সহজলভ্য ও আনন্দদায়ক করে তোলা।
=======
          Welcome to Dk-Gadgets-hub —your one-stop destination for trendy fashion,
          top-quality products, and a seamless online shopping experience.
        </p>

        {/* 2-column grid section */}
        <div className="grid md:grid-cols-2 gap-10 items-center bg-white/70 p-6 rounded-xl shadow-lg backdrop-blur-sm">
          {/* Image */}
          <Image
            src="/about.jpg"
            alt="About FAMShop"
            width={500}
            height={320}
            className="w-full h-80 object-cover rounded-lg shadow-md"
          />

          {/* Text content */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              Who We Are
            </h2>
            <p className="text-gray-700 leading-relaxed text-base md:text-lg">
              At Dk-Gadgets-hub , we believe fashion should be fun, affordable, and
              accessible to everyone. Our dedicated team curates a wide range of
              styles and brands to make sure you find something that fits your
              vibe. Whether you are looking for the latest arrivals or timeless
              classics, we have got you covered.
            </p>
          </div>
        </div>

        {/* Mission section */}
        <div className="mt-16 bg-white/70 p-6 rounded-xl shadow-lg backdrop-blur-sm text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed text-base md:text-lg">
            We aim to empower people through fashion by providing high quality
            products and exceptional service. Our mission is to create an
            enjoyable, trustworthy, and personalized shopping experience for
            every customer.
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd
          </p>
        </div>

        {/* Mission Section */}
        <div className="mt-16 bg-white/80 p-8 rounded-xl shadow-lg backdrop-blur-sm text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
            আমাদের লক্ষ্য
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed text-base md:text-lg">
            মান, আস্থা এবং সৌন্দর্যের সমন্বয়ে প্রতিটি গ্রাহকের জন্য 
            অসাধারণ কেনাকাটার অভিজ্ঞতা তৈরি করা।  
            আমরা চাই, <strong>দারুচিনি</strong> হোক আপনার অনলাইন শপিং-এর প্রথম পছন্দ।
          </p>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-white/80 p-8 rounded-xl shadow-lg backdrop-blur-sm">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
            যোগাযোগ করতে চান?
          </h2>
          <p className="text-gray-600 mb-4 text-base md:text-lg">
            আমাদের সাথে যোগাযোগ করতে{" "}
            <a href="/contact" className="text-rose-500 font-medium underline">
              এখানে ক্লিক করুন
            </a>{" "}
            — আমরা আপনার প্রতিটি মতামত ও প্রশ্নকে আন্তরিকভাবে স্বাগত জানাই।
          </p>
          <a
            href="/contact"
            className="inline-block bg-rose-600 text-white px-6 py-3 rounded-full hover:bg-rose-800 transition"
          >
            যোগাযোগ করুন
          </a>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;