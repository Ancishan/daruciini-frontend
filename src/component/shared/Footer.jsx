"use client";

const Footer = () => {
<<<<<<< HEAD
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-300 pt-10 sm:pt-16 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 pb-8 sm:pb-12">
          {/* Brand & Tagline */}
          <div className="flex flex-col items-start">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-purple-400 mb-2">
              দারুচিনি
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-gray-400">
              সর্বোত্তম মানের পোশাক এবং বিশ্বস্ত কেনাকাটার অভিজ্ঞতা।
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4 border-b-2 border-purple-500 pb-1 sm:pb-2">
              লিংকসমূহ
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              <li>
                <a
                  href="/"
                  className="hover:text-purple-400 transition-colors duration-300"
                >
                  হোম
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="hover:text-purple-400 transition-colors duration-300"
                >
                  আমাদের সম্পর্কে
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-purple-400 transition-colors duration-300"
                >
                  যোগাযোগ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4 border-b-2 border-purple-500 pb-1 sm:pb-2">
              যোগাযোগ
            </h3>
            <ul className="text-xs sm:text-sm space-y-2 sm:space-y-3">
              <li className="flex items-center space-x-2">
                <span className="text-purple-400">
                  {/* Email Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3 w-3 sm:h-4 sm:w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8..."
                    />
                  </svg>
                </span>
                <span>daruchini.shop@gmail.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-purple-400">
                  {/* Phone Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3 w-3 sm:h-4 sm:w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2..."
                    />
                  </svg>
                </span>
                <span>+8801403795799</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-purple-400">
                  {/* Location Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3 w-3 sm:h-4 sm:w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657..."
                    />
                  </svg>
                </span>
                <span>চট্টগ্রাম, বাংলাদেশ</span>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4 border-b-2 border-purple-500 pb-1 sm:pb-2">
              আমাদের অনুসরণ করুন
            </h3>
            <a
              href="https://www.facebook.com/profile.php?id=61575274202346"
              className="text-blue-500 hover:text-purple-400 transition-colors duration-300"
              aria-label="Facebook"
            >
              <svg
                className="h-5 w-5 sm:h-6 sm:w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M22.675 0H1.325C.593 0 0 .593 0 1.326v21.348C0 
         23.407.593 24 1.325 24h11.494v-9.294H9.847v-3.622h2.972V8.413
         c0-2.94 1.796-4.548 4.415-4.548 1.255 0 2.336.093 2.65.135v3.07h-1.819
         c-1.428 0-1.704.678-1.704 1.672v2.191h3.406l-.444 3.622h-2.962V24h5.803
         C23.407 24 24 23.407 24 22.674V1.326C24 .593 23.407 0 22.675 0z"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-4 sm:pt-6 pb-3 sm:pb-4 flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-gray-500 text-center sm:text-left">
          <p className="mb-1 sm:mb-0">
            &copy; {currentYear} দারুচিনি. সর্বস্বত্ব সংরক্ষিত।
          </p>
          <p>
            Developed by{" "}
            <a
              href="mailto:shantodev027@gmail.com"
              className="text-purple-400 hover:underline"
            >
              Shanto Deb
            </a>
          </p>
        </div>
=======
  return (
    <footer className="bg-gray-900 text-white pt-10 pb-6 px-4 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-center md:text-left">
        
        {/* Brand */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-3">DK-GADGET-HUB</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Empowering your shopping experience with quality and trust.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="/" className="hover:text-white transition">Home</a></li>
            <li><a href="/about" className="hover:text-white transition">About Us</a></li>
            <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <ul className="text-sm text-gray-300 space-y-2">
            <li>Email: <a href="mailto:gdk29928@gmail.com" className="hover:text-white">gdk29928@gmail.com</a></li>
            <li>Phone: <a href="tel:+8801622980679" className="hover:text-white">+8801622980679</a></li>
            <li>Location: Chittagong, Bangladesh</li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex justify-center md:justify-start space-x-4">
            <a href="https://www.facebook.com/share/1BtCW2giM3" target="_blank" className="hover:text-white transition">Facebook</a>
            <a href="#" className="hover:text-white transition">Instagram</a>
            <a href="#" className="hover:text-white transition">Twitter</a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} DK-GADGET-HUB. All rights reserved.
      </div>

      <div className="text-center text-sm text-gray-400 mt-2">
        Developed by <span className="font-bold text-white">Shanto Deb (shantodev027@gmail.com)</span>
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd
      </div>
    </footer>
  );
};

export default Footer;
