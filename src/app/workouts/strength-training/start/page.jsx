"use client"
import Link from 'next/link';
import { List, Instagram, Twitter, Facebook } from 'lucide-react';

export default function StartStrengthTraining() {
  return (
    <div className="bg-black text-white min-h-screen font-montserrat">
      {/* Header Component */}
      

      {/* Hero Section */}
      <section className="bg-[#020d1f] py-24 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold text-white">
            Begin Your Strength Journey
          </h1>
          <p className="mt-4 text-xl text-gray-300">
            Choose Your Path
          </p>
          <Link
            href="/workouts/strength-training/select"
            className="mt-8 inline-block bg-[#4a6fa5] text-white px-8 py-3 rounded-md font-semibold text-lg"
          >
            Select a Plan
          </Link>
        </div>
      </section>

      {/* Workout Selection Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-[#4a6fa5] mb-8">
          Choose Your Plan
        </h2>
        <div className="space-y-4">
          {[
            {
              name: 'Powerlifting',
              desc: 'Build maximum strength with squat, bench, and deadlift.',
            },
            {
              name: 'Hypertrophy',
              desc: 'Focus on muscle growth with high-volume workouts.',
            },
            {
              name: 'Functional Strength',
              desc: 'Develop power for everyday performance.',
            },
          ].map((plan) => (
            <div key={plan.name} className="flex items-start">
              <List className="w-6 h-6 text-[#4a6fa5] mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                <p className="text-gray-400">{plan.desc}</p>
                <button
                  className="mt-2 bg-[#4a6fa5] text-white px-4 py-2 rounded-md font-medium text-sm"
                  onClick={() => alert(`Selected ${plan.name} plan`)}
                >
                  Start {plan.name}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Tips Section */}
      <section className="bg-[#020d1f] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#4a6fa5] mb-8">
            Quick Tips for Strength Training
          </h2>
          <div className="space-y-4">
            {[
              { tip: 'Warm up properly to prevent injury.' },
              { tip: 'Focus on form before adding weight.' },
              { tip: 'Rest adequately between heavy sets.' },
            ].map((tip, index) => (
              <div key={index} className="flex items-start">
                <List className="w-6 h-6 text-[#4a6fa5] mr-3 mt-1" />
                <p className="text-gray-400">{tip.tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-8 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-xl font-bold text-[#4a6fa5] mb-4">
            PowerPulse
          </h3>
          <div className="flex justify-center space-x-6 mb-4">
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
          <p className="text-gray-400">
            &copy; 2025 PowerPulse. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}