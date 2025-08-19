"use client"
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-gradient-to-r from-black to-[#020d1f] text-white sticky top-0 z-50 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo with Icon and Tagline */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <svg
                className="w-8 h-8 text-blue-400 animate-pulse"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 3v3m0 12v3m9-9h-3m-12 0H3m16.24-4.24l-2.12-2.12M7.76 7.76L5.64 5.64m12.6 12.6l-2.12-2.12M7.76 16.24L5.64 18.36"
                />
              </svg>
              <span className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-blue-600">
                PowerPulse
              </span>
            </Link>
            <span className="hidden md:block ml-3 text-sm text-blue-300 italic">
              Ignite Your Fitness Journey
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-10">
            <Link
              href="/"
              className="text-gray-200 hover:text-blue-400 transition-colors duration-300 font-medium"
            >
              Home
            </Link>
            <Link
              href="/workouts"
              className="text-gray-200 hover:text-blue-400 transition-colors duration-300 font-medium"
            >
              Workouts
            </Link>
            <Link
              href="/nutrition"
              className="text-gray-200 hover:text-blue-400 transition-colors duration-300 font-medium"
            >
              Nutrition
            </Link>
            <Link
              href="/community"
              className="text-gray-200 hover:text-blue-400 transition-colors duration-300 font-medium"
            >
              Community
            </Link>
            <Link
              href="/profile"
              className="text-gray-200 hover:text-blue-400 transition-colors duration-300 font-medium"
            >
              Profile
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href="/join"
              className="bg-gradient-to-r from-blue-500 to-blue-800 text-white px-6 py-2 rounded-full font-semibold hover:from-blue-400 hover:to-blue-700 transition-all duration-300 transform hover:scale-105"
            >
              Join Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-200 hover:text-blue-400 focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden bg-gradient-to-r from-black to-[#020d1f] py-4">
            <div className="flex flex-col space-y-4 px-4">
              <Link
                href="/"
                className="text-gray-200 hover:text-blue-400 transition-colors duration-200 font-medium"
                onClick={toggleMenu}
              >
                Home
              </Link>
              <Link
                href="/workouts"
                className="text-gray-200 hover:text-blue-400 transition-colors duration-200 font-medium"
                onClick={toggleMenu}
              >
                Workouts
              </Link>
              <Link
                href="/nutrition"
                className="text-gray-200 hover:text-blue-400 transition-colors duration-200 font-medium"
                onClick={toggleMenu}
              >
                Nutrition
              </Link>
              <Link
                href="/community"
                className="text-gray-200 hover:text-blue-400 transition-colors duration-200 font-medium"
                onClick={toggleMenu}
              >
                Community
              </Link>
              <Link
                href="/profile"
                className="text-gray-200 hover:text-blue-400 transition-colors duration-200 font-medium"
                onClick={toggleMenu}
              >
                Profile
              </Link>
              <Link
                href="/join"
                className="bg-gradient-to-r from-blue-500 to-blue-800 text-white px-6 py-2 rounded-full font-semibold hover:from-blue-400 hover:to-blue-700 transition-all duration-200 text-center"
                onClick={toggleMenu}
              >
                Join Now
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
