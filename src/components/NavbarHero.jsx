import React from "react";
import { motion } from "framer-motion";

const NavbarHero = () => {
  return (
    <div className="font-sans text-[#3a2a26]">
      {/* Top Message Bar */}
      <div className="bg-[#b58a7a] text-white text-[13px] flex justify-between items-center px-[85px] py-1 tracking-wide">
        <span>Message for the user</span>
        <div className="flex items-center space-x-6">
          <span>Eng</span>
          <span>USD</span>
          <a href="#account" className="hover:text-gray-100">
            My Account
          </a>
        </div>
      </div>

      {/* Navbar */}
      <header className="bg-white flex justify-between items-center px-[85px] py-6 shadow-sm">
        <div className="text-[28px] font-delicio text-[#3a2a26]">
          Delicio
        </div>
        <nav className="flex items-center space-x-10 font-medium text-[14px]">
          <a href="#home" className="hover:text-[#b58a7a]">HOME</a>
          <a href="#shop" className="hover:text-[#b58a7a]">SHOP</a>
          <a href="#bakery" className="hover:text-[#b58a7a]">BAKERY</a>
          <a href="#about" className="hover:text-[#b58a7a]">ABOUT</a>
          <a href="#purchase" className="hover:text-[#b58a7a]">PURCHASE</a>
          <a href="#contact" className="hover:text-[#b58a7a]">CONTACT</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative h-[550px] flex justify-center items-center text-center overflow-hidden">

        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/images/CHOCOVID.mp4"   // <-- Put your video in public/videos/
          autoPlay
          loop
          muted
          playsInline
        ></video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black opacity-60"></div>

        {/* Hero Content */}
        <motion.div
          className="relative z-10 text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <h2 className="text-[42px] font-delicio leading-[1.0]">We are Delicio</h2>
          <h3 className="text-[42px] font-delicio leading-[1.1] mb-4">Ideal for every Chocoholic</h3>
          <button className="bg-[#b58a7a] hover:bg-[#a57768] text-white px-6 py-3 font-semibold">
            SEE OUR OFFER
          </button>
        </motion.div>
      </section>

      {/* Floating Feature Bar Section */}
      <section className="relative bg-[#4a2e23] h-[80px] flex justify-center items-center">
        <div className="absolute -top-10 bg-white w-[85%] max-w-8xl shadow-lg flex justify-around items-center py-7 px-4">
          <div className="flex items-center space-x-2">
            <i className="fa fa-user text-[#b58a7a] text-xl"></i>
            <span className="text-[13px] font-semibold tracking-wide">PERSONALIZED SHOP</span>
          </div>

          <div className="flex items-center space-x-2">
            <i className="fa fa-bell text-[#b58a7a] text-xl"></i>
            <span className="text-[13px] font-semibold tracking-wide">EMAIL NOTIFICATIONS</span>
          </div>

          <div className="flex items-center space-x-2">
            <i className="fa fa-globe text-[#b58a7a] text-xl"></i>
            <span className="text-[13px] font-semibold tracking-wide">WORLDWIDE SHIPPING</span>
          </div>
        </div>
      </section>

      {/* Product Cards Section */}
      <section className="bg-[#4a2e23] flex justify-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 w-[90%] max-w-7xl">
          {[
            { img: "/images/products/product1.jpg", title: "Cookies", price: "$23.00" },
            { img: "/images/products/product2.jpg", title: "Chocolate Chip", price: "$23.00" },
            { img: "/images/products/product3.jpg", title: "Chocolate Croissants", price: "$23.00" },
            { img: "/images/products/product4.jpg", title: "Bowl Of Choco", price: "$23.00" },
          ].map((product, index) => (
            <motion.div
              key={index}
              className="relative bg-white shadow-lg overflow-hidden group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: false }}
            >
              {/* Card Image */}
              <img
                src={product.img}
                alt={product.title}
                className="w-full h-[280px] object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Original Card Content */}
              <div className="py-5 text-center">
                <h4 className="font-semibold text-[14px] tracking-wide text-[#3a2a26] uppercase">
                  {product.title}
                </h4>
                <p className="font-bold text-[#3a2a26] mt-1">{product.price}</p>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[#b58a7a] bg-opacity-80 translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex flex-col justify-center items-center text-center">
                <h4 className="font-delicio text-white text-[24px] uppercase mb-2">{product.title}</h4>
                <p className="text-white font-semibold mb-4">{product.price}</p>
                <button className="bg-white text-[#b58a7a] px-8 py-3 text-sm font-semibold 
                  transition-colors duration-300 hover:bg-[#4a2e23] hover:text-white">
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Logo Cards Section (Static) */}
      <section className="bg-[#4a2e23] flex justify-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 w-[90%] max-w-7xl">
          <div className="transition-shadow duration-300">
            <img src="/images/products/logo1.png" alt="Logo1" className="w-[120px] h-[120px] object-cover ml-20" />
          </div>
          <div className="transition-shadow duration-300">
            <img src="/images/products/logo2.png" alt="Logo2" className="w-[120px] h-[120px] object-cover ml-20" />
          </div>
          <div className="transition-shadow duration-300">
            <img src="/images/products/logo3.png" alt="Logo3" className="w-[130px] h-[130px] object-cover ml-20" />
          </div>
          <div className="transition-shadow duration-300">
            <img src="/images/products/logo2.png" alt="Logo4" className="w-[120px] h-[120px] object-cover ml-20" />
          </div>
        </div>
      </section>

      {/* Product Cards Second Section */}
      <section className="bg-[#4a2e23] flex justify-center pb-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 w-[90%] max-w-7xl">
          {[
            { img: "/images/products/product5.jpg", title: "Bowl Of Choco", price: "$23.00" },
            { img: "/images/products/product6.jpg", title: "Chocolate Croissants", price: "$23.00" },
            { img: "/images/products/product7.jpg", title: "Chocolate Chip", price: "$23.00" },
            { img: "/images/products/product8.jpg", title: "Popular in Shop", price: "$23.00" },
          ].map((product, index) => (
            <motion.div
              key={index}
              className="relative bg-white shadow-lg overflow-hidden group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: false }}
            >
              <img
                src={product.img}
                alt={product.title}
                className="w-full h-[280px] object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="py-5 text-center">
                <h4 className="font-semibold text-[14px] tracking-wide text-[#3a2a26] uppercase">{product.title}</h4>
                <p className="font-bold text-[#3a2a26] mt-1">{product.price}</p>
              </div>
              <div className="absolute inset-0 bg-[#b58a7a] bg-opacity-80 translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex flex-col justify-center items-center text-center">
                <h4 className="font-delicio text-white text-[24px] uppercase mb-2">{product.title}</h4>
                <p className="text-white font-semibold mb-4">{product.price}</p>
                <button className="bg-white text-[#b58a7a] px-8 py-3 text-sm font-semibold 
                  transition-colors duration-300 hover:bg-[#4a2e23] hover:text-white">
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Facebook Promo Section */}
      <section
        className="relative h-[300px] bg-cover bg-center flex justify-center items-center text-center"
        style={{ backgroundImage: "url('/images/products/footer.jpg')" }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative z-10">
          <h2 className="text-white text-[22px] font-semibold tracking-wide">
            WIN OUR SPECIAL PRIZE ON OUR FACEBOOK PAGE
          </h2>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-[#3a2a26] text-[#d1b6a4] py-16 px-[85px]">
        <div className="grid grid-cols-[1.2fr_0.8fr_0.8fr_1.2fr] gap-6 max-w-7xl mx-auto">
          <div>
            <h3 className="text-[#b58a7a] text-[23px] font-delicio mb-4">Delicio</h3>
            <p className="text-[#ffffff] text-[14px] mb-2">Delicio Webshop, LLC</p>
            <p className="text-[#ffffff] text-[14px] mb-2">South Washington Street 239, Wilmington, DE</p>
            <p className="text-[#ffffff] text-[14px]">+1 800 234 5678</p>
          </div>

          <div>
            <h4 className="text-white text-[16px] font-semibold mb-4 uppercase">My Account</h4>
            <ul className="space-y-2 text-[14px]">
              <li><a href="#" className="text-[#ffffff] hover:text-[#b58a7a]">Cart</a></li>
              <li><a href="#" className="text-[#ffffff] hover:text-[#b58a7a]">Checkout</a></li>
              <li><a href="#" className="text-[#ffffff] hover:text-[#b58a7a]">My Account</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-[16px] font-semibold mb-4 uppercase"> </h4>
            <ul className="mt-10 space-y-2 text-[14px]">
              <li><a href="#" className="text-[#ffffff] hover:text-[#b58a7a]">Customer Assistance</a></li>
              <li><a href="#" className="text-[#ffffff] hover:text-[#b58a7a]">Delivery Information</a></li>
              <li><a href="#" className="text-[#ffffff] hover:text-[#b58a7a]">International Shopping</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#ffffff] text-[16px] font-semibold mb-4 uppercase">About Us</h4>
            <p className="text-[#ffffff] text-[14px] leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. In non vestibulum massa,
              sit amet bibendum eros. In euismod quam et sapien facilisis, nec placerat dolor sodales.
            </p>
          </div>
        </div>

        <div className="border-t border-[#6d4a3b] mt-10 pt-6 text-center text-[13px] text-[#b58a7a]">
          © 2025 Delicio Webshop. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default NavbarHero;