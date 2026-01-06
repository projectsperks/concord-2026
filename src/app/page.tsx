"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
      {/* Overlay for subtlety */}
      

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            CONCORD
          </h2>
          <p className="text-xl text-indigo-600 font-semibold mb-2">
            The first-of-its-kind, unique and extensive
          </p>
          <p className="text-lg text-gray-600 mb-8">
            2026 Career Oriented Music Workshop in Middle Assam
          </p>

          {/* Event Details */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">FOR VOCALISTS, GUITARISTS & LYRICISTS</h3>
            <p className="text-gray-600 mb-4">OF 14 TO 25 YEARS (AGE)</p>
            <p className="text-gray-700 mb-4">
              Learn from industry professionals. Spend four days in nature's embrace.
              Learn to build your career in music. Create your own songs. Build connections and have fun.
            </p>
            <div className="bg-indigo-50 p-4 rounded-lg">
              <p className="text-lg font-semibold text-indigo-800">LIMITED SEATS | REGISTER NOW</p>
              <p className="text-2xl font-bold text-indigo-900">ALL OF THIS AT JUST ₹499</p>
              <p className="text-sm text-indigo-700 mt-2">
                *REGN.FEES INCLUDES STAY & FOOD FOR ALL FOUR DAYS
              </p>
            </div>
            <div className="mt-4 text-gray-700">
              <p className="font-semibold">28 to 31 JANUARY 2026</p>
              <p>Middle Assam, India</p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="space-y-4">
            <Link
              href="/register"
              className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-indigo-700 transition duration-300"
            >
              REGISTER NOW
            </Link>
            <div className="flex justify-center space-x-4">
              <Link
                href="/sponsorship"
                className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition duration-300"
              >
                BECOME A SPONSOR
              </Link>
              <Link
                href="/contact"
                className="bg-gray-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-700 transition duration-300"
              >
                CONTACT US
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-purple-900 to-pink-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2026 RAWKERZ. All rights reserved.</p>
          <p className="mt-2">CONCORD - Music Workshop</p>
          <p className="mt-4 text-sm opacity-75">Made with ❤️ for RAWKERZ</p>
        </div>
      </footer>
    </div>
  );
}
