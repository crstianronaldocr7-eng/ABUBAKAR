"use client";

import { useState, useMemo } from 'react';
import FlightSearchForm, { SearchParams } from '@/components/FlightSearchForm';
import FlightCard from '@/components/FlightCard';
import BookingModal from '@/components/BookingModal';
import { flights, Flight } from '@/data/flights';

export default function Home() {
  const [searchParams, setSearchParams] = useState<SearchParams | null>(null);
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = (params: SearchParams) => {
    setSearchParams(params);
    setShowResults(true);
  };

  const filteredFlights = useMemo(() => {
    if (!searchParams) return [];

    return flights.filter(flight => {
      const matchesRoute = 
        flight.originCode === searchParams.origin &&
        flight.destinationCode === searchParams.destination;
      
      const matchesClass = flight.class === searchParams.travelClass;

      return matchesRoute && matchesClass;
    });
  }, [searchParams]);

  const handleSelectFlight = (flight: Flight) => {
    setSelectedFlight(flight);
  };

  const handleCloseModal = () => {
    setSelectedFlight(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#5C0A2B] via-[#8B1538] to-[#5C0A2B] text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl px-8 py-4">
                <h1 className="text-5xl md:text-6xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>
                  Qatar Airways
                </h1>
              </div>
            </div>
            <p className="text-2xl md:text-3xl text-gray-100 mb-4">
              Going Places Together
            </p>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto">
              Experience world-class service and comfort on your journey to over 160 destinations worldwide
            </p>
          </div>
          
          <div className="flex justify-center">
            <FlightSearchForm onSearch={handleSearch} />
          </div>
        </div>
        
        {/* Decorative wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Search Results */}
      {showResults && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>
              Available Flights
            </h2>
            {searchParams && (
              <p className="text-gray-600">
                {searchParams.origin} → {searchParams.destination} • {searchParams.travelClass} Class
              </p>
            )}
          </div>

          {filteredFlights.length > 0 ? (
            <>
              <p className="text-gray-600 mb-6">
                {filteredFlights.length} {filteredFlights.length === 1 ? 'flight' : 'flights'} found
              </p>
              <div className="space-y-6">
                {filteredFlights.map(flight => (
                  <FlightCard 
                    key={flight.id} 
                    flight={flight} 
                    onSelect={handleSelectFlight}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16 bg-white rounded-xl shadow-lg">
              <svg className="w-24 h-24 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No flights found</h3>
              <p className="text-gray-500">Try adjusting your search criteria</p>
            </div>
          )}
        </section>
      )}

      {/* Features Section */}
      {!showResults && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12" style={{ fontFamily: 'var(--font-playfair)' }}>
            Why Choose Qatar Airways
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-[#5C0A2B] to-[#8B1538] rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Award-Winning Service</h3>
              <p className="text-gray-600">
                Recognized as one of the world's best airlines with exceptional service and hospitality
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-[#5C0A2B] to-[#8B1538] rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Global Network</h3>
              <p className="text-gray-600">
                Fly to over 160 destinations across six continents with seamless connections
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-[#5C0A2B] to-[#8B1538] rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Luxury & Comfort</h3>
              <p className="text-gray-600">
                Experience unparalleled comfort with spacious seating and premium amenities
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Popular Destinations */}
      {!showResults && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12" style={{ fontFamily: 'var(--font-playfair)' }}>
            Popular Destinations
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['London', 'New York', 'Paris', 'Singapore', 'Sydney', 'Dubai', 'Bangkok', 'Hong Kong'].map((city) => (
              <div key={city} className="bg-gradient-to-br from-[#5C0A2B] to-[#8B1538] text-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 cursor-pointer">
                <h3 className="text-xl font-bold">{city}</h3>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
                Qatar Airways
              </h3>
              <p className="text-gray-400">
                Your gateway to the world with exceptional service and comfort.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Qatar Airways. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Booking Modal */}
      {selectedFlight && searchParams && (
        <BookingModal
          flight={selectedFlight}
          passengers={searchParams.passengers}
          onClose={handleCloseModal}
        />
      )}
    </main>
  );
}
