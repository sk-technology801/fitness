"use client"
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Instagram, Twitter, Facebook, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [typedText, setTypedText] = useState('');
  const tagline = 'Unleash Your Inner Strength';

  const testimonials = [
    {
      quote: "PowerPulse transformed my fitness journey with tailored workouts!",
      author: "Sarah K.",
      role: "Fitness Enthusiast",
    },
    {
      quote: "The community challenges keep me motivated every day!",
      author: "Mike R.",
      role: "Strength Coach",
    },
    {
      quote: "Nutrition planning made eating healthy so simple!",
      author: "Emma L.",
      role: "Beginner Athlete",
    },
  ];

  // Typing effect for hero tagline
  useEffect(() => {
    let index = 0;
    const type = () => {
      if (index < tagline.length) {
        setTypedText(tagline.slice(0, index + 1));
        index++;
        setTimeout(type, 100);
      }
    };
    type();
    return () => clearTimeout();
  }, []);

  // Testimonial carousel auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handlePrevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Header Component */}

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-[#020d1f] to-black">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/703016/pexels-photo-703016.jpeg?_gl=1*1tf0o8a*_ga*MTU3NjA0MjQ0NS4xNzUwMzMyOTg3*_ga_8JE65Q40S6*czE3NTU2MDk5NzIkbzU2JGcxJHQxNzU1NjEwNDgyJGo0NyRsMCRoMA.."
            alt="Gym fitness hero"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-[#020d1f] bg-opacity-70"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#4a6fa5] to-[#020d1f]">
            PowerPulse
          </h1>
          <p className="mt-4 text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto animate-pulse">
            {typedText}
            <span className="animate-blink">|</span>
          </p>
          <div className="mt-8 space-x-4">
            <Link
              href="/join"
              className="inline-block bg-[#4a6fa5] text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-[#020d1f] transition-all duration-300 transform hover:scale-105"
            >
              Start Your Journey
            </Link>
            <Link
              href="/features"
              className="inline-block border border-[#4a6fa5] text-[#4a6fa5] px-8 py-3 rounded-full font-semibold text-lg hover:bg-[#4a6fa5] hover:text-white transition-all duration-300"
            >
              Explore Features
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#4a6fa5] mb-12">
          Elevate Your Fitness Game
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Feature 1: Personalized Workouts */}
          <div className="bg-[#020d1f] p-6 rounded-lg border-2 border-transparent bg-gradient-to-br from-[#020d1f] to-black hover:scale-105 transition-transform duration-300">
            <svg
              className="w-12 h-12 text-[#4a6fa5] mb-4 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            <h3 className="text-xl font-semibold text-white text-center">
              Personalized Workouts
            </h3>
            <p className="mt-2 text-gray-400 text-center">
              AI-driven exercise plans tailored to your goals, adapting as you progress.
            </p>
          </div>

          {/* Feature 2: Nutrition Planning */}
          <div className="bg-[#020d1f] p-6 rounded-lg border-2 border-transparent bg-gradient-to-br from-[#020d1f] to-black hover:scale-105 transition-transform duration-300">
            <svg
              className="w-12 h-12 text-[#4a6fa5] mb-4 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="text-xl font-semibold text-white text-center">
              Nutrition Planning
            </h3>
            <p className="mt-2 text-gray-400 text-center">
              Custom meal plans crafted by experts to fuel your performance.
            </p>
          </div>

          {/* Feature 3: Community Challenges */}
        <div className="bg-[#020d1f] p-6 rounded-lg border-2 border-transparent bg-gradient-to-br from-[#020d1f] to-black hover:scale-105 transition-transform duration-300">
            <svg
              className="w-12 h-12 text-[#4a6fa5] mb-4 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 005.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <h3 className="text-xl font-semibold text-white text-center">
              Community Challenges
            </h3>
            <p className="mt-2 text-gray-400 text-center">
              Compete in global fitness challenges to stay driven and connected.
            </p>
          </div>

          {/* Feature 4: Live Coaching */}
          <div className="bg-[#020d1f] p-6 rounded-lg border-2 border-transparent bg-gradient-to-br from-[#020d1f] to-black hover:scale-105 transition-transform duration-300">
            <svg
              className="w-12 h-12 text-[#4a6fa5] mb-4 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>
            <h3 className="text-xl font-semibold text-white text-center">
              Live Coaching
            </h3>
            <p className="mt-2 text-gray-400 text-center">
              Real-time guidance from certified trainers to maximize your results.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonial Carousel */}
      <section className="bg-[#020d1f] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#4a6fa5] mb-8">
            Success Stories
          </h2>
          <div className="relative bg-black bg-opacity-80 p-8 rounded-lg shadow-lg">
            <p className="text-lg text-gray-300 italic">"{testimonials[currentTestimonial].quote}"</p>
            <p className="mt-4 text-[#4a6fa5] font-semibold">{testimonials[currentTestimonial].author}</p>
            <p className="text-gray-400">{testimonials[currentTestimonial].role}</p>
            <button
              onClick={handlePrevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#4a6fa5] hover:text-[#6b8fc7]"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={handleNextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#4a6fa5] hover:text-[#6b8fc7]"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </section>

      {/* Progress Tracker Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#4a6fa5] mb-12">
          Track Your Progress
        </h2>
        <div className="bg-[#020d1f] p-8 rounded-lg shadow-lg flex flex-col md:flex-row items-center">
          <div className="md:w-1/2">
            <h3 className="text-2xl font-semibold text-white mb-4">
              Visualize Your Success
            </h3>
            <p className="text-gray-400 mb-6">
              Monitor your workouts, nutrition, and goals with our interactive progress tracker, designed to keep you motivated.
            </p>
            <Link
              href="/progress"
              className="inline-block bg-[#4a6fa5] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#020d1f] transition-all duration-300"
            >
              See Your Stats
            </Link>
          </div>
          <div className="md:w-1/2 mt-6 md:mt-0 md:ml-6">
            <svg
              className="w-full h-40"
              viewBox="0 0 200 100"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 80 L50 60 L100 70 L150 40 L190 70"
                fill="none"
                stroke="url(#grad)"
                strokeWidth="4"
              />
              <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{ stopColor: '#4a6fa5', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#020d1f', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#020d1f] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Redefine Fitness?
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Join PowerPulse today and unlock a world of fitness possibilities tailored just for you.
          </p>
          <Link
            href="/join"
            className="inline-block bg-[#4a6fa5] text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-[#020d1f] transition-all duration-300 transform hover:scale-105"
          >
            Get Started Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-[#4a6fa5] mb-4">
                PowerPulse
              </h3>
              <p className="text-gray-400">
                Your ultimate fitness companion for a stronger, healthier you.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#4a6fa5] mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/privacy" className="text-gray-400 hover:text-[#4a6fa5]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-gray-400 hover:text-[#4a6fa5]">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-gray-400 hover:text-[#4a6fa5]">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#4a6fa5] mb-4">
                Stay Connected
              </h3>
              <div className="flex space-x-4 mb-4">
                <a href="https://instagram.com" className="text-gray-400 hover:text-[#4a6fa5]">
                  <Instagram size={24} />
                </a>
                <a href="https://twitter.com" className="text-gray-400 hover:text-[#4a6fa5]">
                  <Twitter size={24} />
                </a>
                <a href="https://facebook.com" className="text-gray-400 hover:text-[#4a6fa5]">
                  <Facebook size={24} />
                </a>
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full p-2 rounded-l-md bg-gray-800 text-gray-300 border-none focus:ring-2 focus:ring-[#4a6fa5]"
                />
                <button className="mt-2 w-full bg-[#4a6fa5] text-white py-2 rounded-md hover:bg-[#020d1f]">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          <p className="text-center text-gray-400 mt-8">
            &copy; 2025 PowerPulse. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}