"use client";

import { useState, useMemo } from 'react';
import ResortCard from '@/components/ResortCard';
import FilterSidebar, { FilterState } from '@/components/FilterSidebar';
import SearchBar from '@/components/SearchBar';
import { resorts } from '@/data/resorts';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 2000],
    guests: 0,
    bedrooms: 0,
    amenities: [],
  });

  const filteredResorts = useMemo(() => {
    return resorts.filter(resort => {
      // Search filter
      const matchesSearch = searchQuery === '' || 
        resort.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resort.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resort.country.toLowerCase().includes(searchQuery.toLowerCase());

      // Price filter
      const matchesPrice = resort.price <= filters.priceRange[1];

      // Guests filter
      const matchesGuests = filters.guests === 0 || resort.guests >= filters.guests;

      // Bedrooms filter
      const matchesBedrooms = filters.bedrooms === 0 || resort.bedrooms >= filters.bedrooms;

      // Amenities filter
      const matchesAmenities = filters.amenities.length === 0 || 
        filters.amenities.every(amenity => resort.amenities.includes(amenity));

      return matchesSearch && matchesPrice && matchesGuests && matchesBedrooms && matchesAmenities;
    });
  }, [searchQuery, filters]);

  const featuredResorts = resorts.filter(r => r.featured);

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
              Discover Your Dream Escape
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8">
              Exclusive private resorts in the world's most stunning destinations
            </p>
          </div>
          
          <div className="flex justify-center">
            <SearchBar onSearch={setSearchQuery} />
          </div>
        </div>
        
        {/* Decorative wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Featured Resorts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-8" style={{ fontFamily: 'var(--font-playfair)' }}>
          Featured Resorts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {featuredResorts.map(resort => (
            <ResortCard key={resort.id} resort={resort} />
          ))}
        </div>
      </section>

      {/* All Resorts with Filters */}
      <section id="resorts" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-8" style={{ fontFamily: 'var(--font-playfair)' }}>
          All Resorts
        </h2>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-80 flex-shrink-0">
            <FilterSidebar filters={filters} onFilterChange={setFilters} />
          </aside>

          {/* Resort Grid */}
          <div className="flex-1">
            {filteredResorts.length > 0 ? (
              <>
                <p className="text-gray-600 mb-6">
                  {filteredResorts.length} {filteredResorts.length === 1 ? 'resort' : 'resorts'} found
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {filteredResorts.map(resort => (
                    <ResortCard key={resort.id} resort={resort} />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-16">
                <svg className="w-24 h-24 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No resorts found</h3>
                <p className="text-gray-500">Try adjusting your filters or search query</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
                LuxeResorts
              </h3>
              <p className="text-gray-400">
                Your gateway to exclusive private vacation experiences worldwide.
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
            <p>&copy; 2025 LuxeResorts. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
