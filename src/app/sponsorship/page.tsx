"use client";

import Link from "next/link";

export default function Sponsorship() {

  const tiers = [
    {
      name: "DIAMOND SPONSORS",
      description: "Positions you as the Title Sponsor and foundational patron of this educational revolution. Your investment grants the highest recognition and visibility, signifying your fundamental commitment to regional music excellence, with potential dedicated instrument placement in the curriculum.",
      benefits: [
        "Logo on Event Materials",
        "Media Mentions & Features",
        "Direct Audience Exposure",
        "Championing Systematic Change",
        "Dedicated Exhibition Space",
        "Key Speaking Opportunities",
        "VIP Networking Access",
        "Product Sampling & Giveaways"
      ]
    },
    {
      name: "GOLD SPONSORS",
      description: "As a Powered By sponsor, you receive prominent recognition throughout the event. This includes high-visibility logo display on all key event materials and inclusion in press releases, ensuring your commitment to fostering artistic growth is widely recognized.",
      benefits: [
        "Logo on Event Materials",
        "Media Mentions & Features",
        "Direct Audience Exposure",
        "Championing Systematic Change",
        "Dedicated Exhibition Space",
        "Key Speaking Opportunities",
        "VIP Networking Access",
        "Product Sampling & Giveaways"
      ]
    },
    {
      name: "SILVER SPONSORS",
      description: "This tier positions you as a Co-powered By sponsor and key partner. Your logo will have strong presence on main banners and essential digital collateral, except exclusive merchandises and gift hampers, showcasing your support for specialized skill education in the region.",
      benefits: [
        "Logo on Event Materials",
        "Media Mentions & Features",
        "Direct Audience Exposure",
        "Championing Systematic Change",
        "Dedicated Exhibition Space",
        "Key Speaking Opportunities",
        "VIP Networking Access",
        "Product Sampling & Giveaways"
      ]
    },
    {
      name: "BRONZE SPONSORS",
      description: "Under General Sponsorship Perks, you are recognized as a vital supporting partner. Your logo will be included on select event materials and official workshop thank-you communications, acknowledging your valuable contribution to the success of CONCORD.",
      benefits: [
        "Logo on select Event Materials",
        "Inclusion in thank-you communications",
        "Acknowledgment of contribution"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-100">
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">CALL FOR SPONSORS</h1>
          <h2 className="text-2xl text-indigo-600 font-semibold mb-8">WHY SHOULD YOU SPONSOR US?</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">BRAND VISIBILITY & RECOGNITION</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Logo on Event Materials</li>
              <li>• Media Mentions & Features</li>
              <li>• Direct Audience Exposure</li>
              <li>• Championing Systematic Change</li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">DIRECT ENGAGEMENT & NETWORKING</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Dedicated Exhibition Space</li>
              <li>• Key Speaking Opportunities</li>
              <li>• VIP Networking Access</li>
              <li>• Product Sampling & Giveaways</li>
            </ul>
          </div>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">SPONSORSHIP SLOTS</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {tiers.map((tier, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-indigo-600 mb-4">{tier.name}</h3>
              <p className="text-gray-700 mb-6">{tier.description}</p>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Benefits Include:</h4>
              <ul className="space-y-2 text-gray-700 mb-6">
                {tier.benefits.map((benefit, idx) => (
                  <li key={idx}>• {benefit}</li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition duration-300"
              >
                Contact Us to Sponsor
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-xl font-semibold text-gray-900 mb-4">DON'T LET THIS WONDERFUL OPPORTUNITY SLIP OUT OF YOUR HANDS!</p>
          <Link
            href="/contact"
            className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-green-700 transition duration-300"
          >
            GET IN TOUCH TODAY
          </Link>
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
