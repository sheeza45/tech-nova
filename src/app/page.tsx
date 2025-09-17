"use client";

import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-bold text-blue-600">TechNova</h1>
          <ul className="flex space-x-6">
            <li><a href="#home" className="hover:text-blue-600">Home</a></li>
            <li><a href="#services" className="hover:text-blue-600">Services</a></li>
            <li><a href="#portfolio" className="hover:text-blue-600">Portfolio</a></li>
            <li><a href="#about" className="hover:text-blue-600">About</a></li>
            <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto text-center px-6">
          <h2 className="text-5xl font-bold mb-4">Welcome to TechNova</h2>
          <p className="text-lg mb-6">
            Innovative IT solutions to take your business to the next level 🚀
          </p>
          <a
            href="#services"
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200"
          >
            Explore Services
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 max-w-7xl mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-10">Our Services</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 shadow-lg rounded-lg text-center">
            <Image src="/service1.jpg" alt="Service 1" width={400} height={250} className="rounded-md mx-auto" />
            <h4 className="mt-4 text-xl font-semibold">Web Development</h4>
            <p className="text-gray-600 mt-2">
              Build modern, scalable, and high-performance websites.
            </p>
          </div>
          <div className="bg-white p-6 shadow-lg rounded-lg text-center">
            <Image src="/service2.jpg" alt="Service 2" width={400} height={250} className="rounded-md mx-auto" />
            <h4 className="mt-4 text-xl font-semibold">Mobile Apps</h4>
            <p className="text-gray-600 mt-2">
              Custom mobile applications for Android and iOS platforms.
            </p>
          </div>
          <div className="bg-white p-6 shadow-lg rounded-lg text-center">
            <Image src="/service3.jpg" alt="Service 3" width={400} height={250} className="rounded-md mx-auto" />
            <h4 className="mt-4 text-xl font-semibold">Cloud Solutions</h4>
            <p className="text-gray-600 mt-2">
              Secure and scalable cloud infrastructure for your business.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-10">Our Portfolio</h3>
          <p className="text-center text-gray-600 max-w-2xl mx-auto">
            We have successfully delivered projects for clients across different industries including healthcare, finance, and e-commerce.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 max-w-7xl mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-10">About Us</h3>
        <p className="text-gray-700 text-center max-w-3xl mx-auto">
          TechNova is a leading IT solutions company with a mission to help businesses
          leverage the power of technology. Our team of skilled developers,
          designers, and strategists work together to create impactful digital solutions.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-6">Get in Touch</h3>
          <p className="mb-6">We’d love to hear from you! Contact us today for your project needs.</p>
          <a
            href="mailto:info@technova.com"
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200"
          >
            info@technova.com
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        <p>© 2025 TechNova. All rights reserved.</p>
      </footer>
    </div>
  );
}
