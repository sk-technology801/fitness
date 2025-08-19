"use client"
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { List, TrendingUp, Video, Search, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Workouts() {
  const [currentCategory, setCurrentCategory] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);
  const tagline = 'Forge Your Strength';
  const subtitle = ['Sculpt Your Body', 'Dominate with PowerPulse'];
  const categories = ['All', 'Weightlifting', 'Bodyweight', 'Stretching'];

  // Category carousel auto-scroll
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentCategory((prev) => (prev + 1) % categories.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [categories.length]);

  // Progress percentage animation
  useEffect(() => {
    const timer = setInterval(() => {
      setProgressPercent((prev) => (prev < 75 ? prev + 1 : 75));
    }, 20);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-black text-white min-h-screen font-montserrat">
      {/* Header Component */}

      {/* Hero Section */}
      <section className="relative bg-[#020d1f] py-32 text-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="/videos/push-ups.mp4" type="video/mp4" />
          {/* Download the Pexels video (https://www.pexels.com/video/man-doing-push-ups-6388436/) and place it in public/videos/push-ups.mp4 */}
          {/* Alternative: External URL (may have CORS issues, not recommended) */}
          {/* <source src="https://videos.pexels.com/video-files/6388436/6388436-hd_1920_1080_30fps.mp4" type="video/mp4" /> */}
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-[#020d1f]/50 z-10"></div>
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-6xl md:text-8xl font-extrabold text-white">
            {tagline}
          </h1>
          <div className="mt-6 max-w-2xl mx-auto">
            {subtitle.map((line, index) => (
              <p
                key={index}
                className="text-xl md:text-2xl text-gray-300"
              >
                {line}
              </p>
            ))}
          </div>
          <Link
            href="/workouts/start"
            className="mt-10 inline-block bg-gradient-to-r from-[#4a6fa5] to-[#020d1f] text-white px-12 py-5 rounded-full font-semibold text-2xl relative overflow-hidden group transition-all duration-300 transform hover:scale-105 hover:[box-shadow:0_0_20px_rgba(74,111,165,0.9)] animate-glow-border"
          >
            Start Your Journey
            <span className="absolute inset-0 border-2 border-[#4a6fa5]/50 rounded-full group-hover:animate-ripple"></span>
          </Link>
        </div>
      </section>

      {/* Workout Plans Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#4a6fa5] mb-12 [text-shadow:0_2px_4px_rgba(0,0,0,0.3)]">
          Elite Workout Plans
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {['Strength Training', 'Cardio Blast', 'HIIT'].map((plan, index) => (
            <div
              key={plan}
              className="bg-[#020d1f]/80 backdrop-blur-md p-6 rounded-xl border border-[#4a6fa5]/30 hover:border-[#4a6fa5] transition-all duration-300 group hover:bg-gradient-to-br hover:from-[#4a6fa5]/20 hover:to-[#020d1f] hover:[box-shadow:0_0_20px_rgba(74,111,165,0.5)] animate-gradient-shift"
            >
              <List className="w-12 h-12 text-[#4a6fa5] mb-4 mx-auto animate-pulse" />
              <h3 className="text-xl font-semibold text-white text-center">{plan}</h3>
              <p className="mt-2 text-gray-400 text-center">
                {plan === 'Strength Training'
                  ? 'Build muscle with heavy lifts and progressive overload.'
                  : plan === 'Cardio Blast'
                  ? 'Boost endurance with high-intensity cardio.'
                  : 'Maximize calorie burn with intense intervals.'}
              </p>
              <Link
                href={`/workouts/${plan.toLowerCase().replace(' ', '-')}`}
                className="mt-4 inline-block text-[#4a6fa5] hover:text-white transition-colors duration-200 font-medium"
              >
                Explore Plan
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Exercise Library Section */}
      <section className="bg-[#020d1f] py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#4a6fa5]/10 to-transparent animate-section-pulse"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#4a6fa5] mb-12 [text-shadow:0_2px_4px_rgba(0,0,0,0.3)]">
            Exercise Library
          </h2>
          <div className="relative flex justify-center mb-8">
            <div className="flex gap-4 overflow-hidden max-w-md">
              {categories.map((category, index) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full font-medium transition-all duration-300 transform ${
                    currentCategory === index
                      ? 'bg-gradient-to-r from-[#4a6fa5] to-[#020d1f] text-white scale-110 [box-shadow:0_0_10px_rgba(74,111,165,0.7)]'
                      : 'bg-[#020d1f] text-[#4a6fa5] border border-[#4a6fa5]/50 hover:bg-[#4a6fa5] hover:text-white'
                  }`}
                  onClick={() => setCurrentCategory(index)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {['Weightlifting', 'Bodyweight', 'Stretching'].map((type) => (
              <div
                key={type}
                className="bg-[#020d1f]/80 backdrop-blur-md p-6 rounded-xl border border-[#4a6fa5]/30 hover:border-[#4a6fa5] transition-all duration-300"
              >
                <List className="w-12 h-12 text-[#4a6fa5] mb-4 mx-auto animate-pulse" />
                <h3 className="text-xl font-semibold text-white text-center">{type}</h3>
                <p className="mt-2 text-gray-400 text-center">
                  {type === 'Weightlifting'
                    ? 'Master compound lifts with video tutorials.'
                    : type === 'Bodyweight'
                    ? 'Train anywhere with no equipment.'
                    : 'Improve flexibility with guided routines.'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Progress Tracking Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#4a6fa5] mb-12 [text-shadow:0_2px_4px_rgba(0,0,0,0.3)]">
          Track Your Gains
        </h2>
        <div className="bg-[#020d1f]/80 backdrop-blur-md p-8 rounded-xl border border-[#4a6fa5]/30 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2">
            <h3 className="text-2xl font-semibold text-white mb-4">Log Every Rep</h3>
            <p className="text-gray-400 mb-6">
              Monitor your progress with a sleek, real-time analytics dashboard.
            </p>
            <Link
              href="/progress"
              className="inline-block bg-gradient-to-r from-[#4a6fa5] to-[#020d1f] text-white px-6 py-2 rounded-full font-semibold hover:bg-gradient-to-l hover:from-[#020d1f] hover:to-[#4a6fa5] transition-all duration-300"
            >
              View Progress
            </Link>
          </div>
          <div className="md:w-1/2 mt-6 md:mt-0 md:ml-6 relative">
            <svg
              className="w-40 h-40 mx-auto"
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="url(#progressGrad)"
                strokeWidth="8"
                strokeDasharray="283"
                strokeDashoffset={283 - (progressPercent / 100) * 283}
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#020d1f"
                strokeWidth="10"
                opacity="0.3"
              />
              <TrendingUp className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-[#4a6fa5] animate-pulse" />
              <defs>
                <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{ stopColor: '#4a6fa5', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#d4d4d8', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
            </svg>
            <p className="text-center text-gray-400 mt-4">{progressPercent}% to Next Level</p>
          </div>
        </div>
      </section>

      {/* Live Workouts Section */}
      <section className="bg-[#020d1f] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#4a6fa5] mb-12 [text-shadow:0_2px_4px_rgba(0,0,0,0.3)]">
            Live Workout Sessions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {['Strength Classes', 'HIIT Workouts'].map((session, index) => (
              <div
                key={session}
                className="relative bg-[#020d1f]/80 backdrop-blur-md p-6 rounded-xl border border-[#4a6fa5]/30 hover:border-[#4a6fa5] transition-all duration-300 group"
              >
                <div className="relative w-full h-40 bg-gray-800 rounded-lg overflow-hidden mb-4">
                  <Video className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 text-[#4a6fa5] opacity-100" />
                  <div className="absolute inset-0 bg-[#4a6fa5]/20 group-hover:bg-[#4a6fa5]/40 transition-all duration-300"></div>
                  <div className="absolute bottom-2 right-2 text-[#4a6fa5] text-sm animate-countdown">
                    {session === 'Strength Classes' ? '23:59:45' : '00:59:45'}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white text-center">{`Live ${session}`}</h3>
                <p className="mt-2 text-gray-400 text-center">
                  {session === 'Strength Classes'
                    ? 'Join real-time strength sessions with top trainers.'
                    : 'Sweat it out with high-energy live HIIT classes.'}
                </p>
                <p className="mt-2 text-[#4a6fa5] text-center">
                  {session === 'Strength Classes' ? 'Tomorrow, 7 PM' : 'Today, 6 PM'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-[#020d1f] py-32 overflow-hidden border-y-2 border-[#4a6fa5]/30 animate-glow-section">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 [text-shadow:0_2px_8px_rgba(0,0,0,0.5)]">
            Become Unstoppable
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Join PowerPulse and transform your body with elite training plans.
          </p>
          <Link
            href="/join"
            className="inline-block bg-gradient-to-r from-[#4a6fa5] to-[#020d1f] text-white px-10 py-4 rounded-full font-semibold text-xl hover:bg-gradient-to-l hover:from-[#020d1f] hover:to-[#4a6fa5] transition-all duration-300 transform hover:scale-105 hover:[box-shadow:0_0_15px_rgba(74,111,165,0.7)]"
          >
            Join Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-black py-8 overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#4a6fa5]/30 to-transparent animate-wave"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-[#4a6fa5] mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#4a6fa5] to-[#d4d4d8]">
                PowerPulse
              </h3>
              <p className="text-gray-400">
                Your ultimate fitness companion for a stronger, healthier you.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#4a6fa5] mb-4">Quick Links</h3>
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
              <h3 className="text-xl font-semibold text-[#4a6fa5] mb-4">Stay Connected</h3>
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
                <button className="mt-2 w-full bg-[#4a6fa5] text-white py-2 rounded-md hover:bg-[#020d1f] transition-all duration-200">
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