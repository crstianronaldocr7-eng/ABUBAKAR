"use client";

import { useState } from 'react';

interface FlightSearchFormProps {
  onSearch: (searchParams: SearchParams) => void;
}

export interface SearchParams {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  passengers: number;
  travelClass: 'Economy' | 'Business' | 'First';
  tripType: 'one-way' | 'round-trip';
}

export default function FlightSearchForm({ onSearch }: FlightSearchFormProps) {
  const [tripType, setTripType] = useState<'one-way' | 'round-trip'>('round-trip');
  const [origin, setOrigin] = useState('DOH');
  const [destination, setDestination] = useState('LHR');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [travelClass, setTravelClass] = useState<'Economy' | 'Business' | 'First'>('Economy');

  const airports = [
    { code: 'DOH', name: 'Doha (DOH)' },
    { code: 'DXB', name: 'Dubai (DXB)' },
    { code: 'LHR', name: 'London (LHR)' },
    { code: 'JFK', name: 'New York (JFK)' },
    { code: 'CDG', name: 'Paris (CDG)' },
    { code: 'SIN', name: 'Singapore (SIN)' },
    { code: 'BKK', name: 'Bangkok (BKK)' },
    { code: 'SYD', name: 'Sydney (SYD)' },
    { code: 'HKG', name: 'Hong Kong (HKG)' },
    { code: 'FRA', name: 'Frankfurt (FRA)' },
    { code: 'MUC', name: 'Munich (MUC)' },
    { code: 'BCN', name: 'Barcelona (BCN)' },
    { code: 'MAD', name: 'Madrid (MAD)' },
    { code: 'FCO', name: 'Rome (FCO)' },
    { code: 'IST', name: 'Istanbul (IST)' },
    { code: 'KUL', name: 'Kuala Lumpur (KUL)' },
    { code: 'BOM', name: 'Mumbai (BOM)' },
    { code: 'DEL', name: 'Delhi (DEL)' },
    { code: 'MEL', name: 'Melbourne (MEL)' },
    { code: 'LAX', name: 'Los Angeles (LAX)' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      origin,
      destination,
      departureDate,
      returnDate,
      passengers,
      travelClass,
      tripType,
    });
  };

  const swapAirports = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl p-8 max-w-5xl w-full">
      {/* Trip Type Selector */}
      <div className="flex gap-6 mb-6">
        <label className="flex items-center cursor-pointer">
          <input
            type="radio"
            name="tripType"
            value="round-trip"
            checked={tripType === 'round-trip'}
            onChange={(e) => setTripType(e.target.value as 'round-trip')}
            className="w-4 h-4 text-[#5C0A2B] focus:ring-[#5C0A2B]"
          />
          <span className="ml-2 text-gray-700 font-medium">Round Trip</span>
        </label>
        <label className="flex items-center cursor-pointer">
          <input
            type="radio"
            name="tripType"
            value="one-way"
            checked={tripType === 'one-way'}
            onChange={(e) => setTripType(e.target.value as 'one-way')}
            className="w-4 h-4 text-[#5C0A2B] focus:ring-[#5C0A2B]"
          />
          <span className="ml-2 text-gray-700 font-medium">One Way</span>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Origin */}
        <div className="relative">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            From
          </label>
          <select
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5C0A2B] focus:border-transparent appearance-none bg-white"
            required
          >
            {airports.map((airport) => (
              <option key={airport.code} value={airport.code}>
                {airport.name}
              </option>
            ))}
          </select>
        </div>

        {/* Swap Button */}
        <div className="hidden lg:flex items-end justify-center pb-3">
          <button
            type="button"
            onClick={swapAirports}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            title="Swap airports"
          >
            <svg className="w-6 h-6 text-[#5C0A2B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </button>
        </div>

        {/* Destination */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            To
          </label>
          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5C0A2B] focus:border-transparent appearance-none bg-white"
            required
          >
            {airports.map((airport) => (
              <option key={airport.code} value={airport.code}>
                {airport.name}
              </option>
            ))}
          </select>
        </div>

        {/* Departure Date */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Departure
          </label>
          <input
            type="date"
            value={departureDate}
            onChange={(e) => setDepartureDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5C0A2B] focus:border-transparent"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Return Date */}
        {tripType === 'round-trip' && (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Return
            </label>
            <input
              type="date"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              min={departureDate || new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5C0A2B] focus:border-transparent"
              required={tripType === 'round-trip'}
            />
          </div>
        )}

        {/* Passengers */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Passengers
          </label>
          <select
            value={passengers}
            onChange={(e) => setPassengers(parseInt(e.target.value))}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5C0A2B] focus:border-transparent appearance-none bg-white"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Passenger' : 'Passengers'}
              </option>
            ))}
          </select>
        </div>

        {/* Travel Class */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Class
          </label>
          <select
            value={travelClass}
            onChange={(e) => setTravelClass(e.target.value as 'Economy' | 'Business' | 'First')}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5C0A2B] focus:border-transparent appearance-none bg-white"
          >
            <option value="Economy">Economy</option>
            <option value="Business">Business</option>
            <option value="First">First Class</option>
          </select>
        </div>
      </div>

      {/* Search Button */}
      <button
        type="submit"
        className="w-full bg-gradient-to-r from-[#5C0A2B] to-[#8B1538] text-white py-4 rounded-lg font-bold text-lg hover:from-[#4A0822] hover:to-[#6F1029] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
      >
        Search Flights
      </button>
    </form>
  );
}
