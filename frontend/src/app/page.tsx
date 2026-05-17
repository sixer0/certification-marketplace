import React from 'react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-secondary">
      {/* Hero Section */}
      <section className="bg-primary text-white py-20 px-4 text-center">
        <h1 className="text-5xl font-heading font-bold mb-4">Elevate Your Career</h1>
        <p className="text-xl mb-8 opacity-90">Industry-recognized certifications to prove your competency.</p>
        <div className="flex justify-center gap-4">
          <button className="bg-white text-primary px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
            Explore Programs
          </button>
          <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-bold hover:bg-white hover:text-primary transition">
            Learn More
          </button>
        </div>
      </section>

      {/* Program Catalog (Mock) */}
      <section className="max-w-7xl mx-auto py-16 px-4">
        <h2 className="text-3xl font-heading font-bold mb-8 text-center">Our Certification Programs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition">
              <div className="w-full h-40 bg-gray-200 rounded-lg mb-4"></div>
              <h3 className="text-xl font-bold mb-2">Professional Certification {i}</h3>
              <p className="text-gray-600 mb-4">Become a certified expert in the latest industry standards.</p>
              <div className="flex justify-between items-center">
                <span className="text-primary font-bold text-lg">Rp 2.500.000</span>
                <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
