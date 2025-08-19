"use client"
import Link from 'next/link';
import { List, TrendingUp, Instagram, Twitter, Facebook } from 'lucide-react';

export default function StrengthTraining() {
  return (
    <div className="bg-black text-white min-h-screen font-montserrat">
      {/* Header Component */}
      

      {/* Hero Section */}
      <section className="bg-[#020d1f] py-24 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold text-white">
            Strength Training
          </h1>
          <p className="mt-4 text-xl text-gray-300">
            Build Muscle, Gain Power
          </p>
          <Link
            href="/workouts/strength-training/start"
            className="mt-8 inline-block bg-[#4a6fa5] text-white px-8 py-3 rounded-md font-semibold text-lg"
          >
            Start Now
          </Link>
        </div>
      </section>

      {/* Strength Training Plans Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-[#4a6fa5] mb-8">
          Training Plans
        </h2>
        <div className="space-y-4">
          {[
            {
              name: 'Powerlifting',
              desc: 'Focus on squat, bench, deadlift for maximum strength.',
            },
            {
              name: 'Hypertrophy',
              desc: 'High-volume workouts to build muscle mass.',
            },
            {
              name: 'Functional Strength',
              desc: 'Train for real-world power and performance.',
            },
          ].map((plan) => (
            <div key={plan.name} className="flex items-start">
              <List className="w-6 h-6 text-[#4a6fa5] mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                <p className="text-gray-400">{plan.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Strength Exercise Library Section */}
      <section className="bg-[#020d1f] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#4a6fa5] mb-8">
            Key Exercises
          </h2>
          <div className="space-y-4">
            {[
              {
                name: 'Squat',
                desc: 'Legs and core strength. Keep knees over toes.',
              },
              {
                name: 'Bench Press',
                desc: 'Upper body power. Maintain wrist alignment.',
              },
              {
                name: 'Deadlift',
                desc: 'Posterior chain strength. Keep back straight.',
              },
            ].map((exercise) => (
              <div key={exercise.name} className="flex items-start">
                <List className="w-6 h-6 text-[#4a6fa5] mr-3 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-white">{exercise.name}</h3>
                  <p className="text-gray-400">{exercise.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Progress Tracking Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-[#4a6fa5] mb-8">
          Track Your Progress
        </h2>
        <div className="flex items-center">
          <TrendingUp className="w-8 h-8 text-[#4a6fa5] mr-4" />
          <div>
            <h3 className="text-lg font-semibold text-white">Your Strength Gains</h3>
            <p className="text-gray-400">75% to Next Personal Record</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#020d1f] py-12 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            Join PowerPulse
          </h2>
          <p className="text-lg text-gray-300 mb-6">
            Start your strength journey today.
          </p>
          <Link
            href="/join"
            className="inline-block bg-[#4a6fa5] text-white px-8 py-3 rounded-md font-semibold text-lg"
          >
            Join Now
          </Link>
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