"use client";

import { Flight } from '@/data/flights';

interface FlightCardProps {
  flight: Flight;
  onSelect: (flight: Flight) => void;
}

export default function FlightCard({ flight, onSelect }: FlightCardProps) {
  const getClassBadgeColor = (flightClass: string) => {
    switch (flightClass) {
      case 'First':
        return 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white';
      case 'Business':
        return 'bg-gradient-to-r from-[#5C0A2B] to-[#8B1538] text-white';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200 hover:border-[#5C0A2B]">
      <div className="p-6">
        {/* Header with Flight Number and Class */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-800">{flight.flightNumber}</h3>
            <p className="text-sm text-gray-500">{flight.aircraft}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getClassBadgeColor(flight.class)}`}>
            {flight.class}
          </span>
        </div>

        {/* Flight Route and Times */}
        <div className="flex items-center justify-between mb-6">
          {/* Departure */}
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-800">{flight.departureTime}</p>
            <p className="text-lg font-semibold text-gray-600 mt-1">{flight.originCode}</p>
            <p className="text-sm text-gray-500">{flight.origin}</p>
          </div>

          {/* Flight Path */}
          <div className="flex-1 mx-6">
            <div className="relative">
              <div className="border-t-2 border-gray-300 relative">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-2">
                  <svg className="w-6 h-6 text-[#5C0A2B]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                  </svg>
                </div>
              </div>
              <p className="text-center text-sm text-gray-500 mt-2">{flight.duration}</p>
              {flight.stops === 0 ? (
                <p className="text-center text-xs text-green-600 font-semibold">Non-stop</p>
              ) : (
                <p className="text-center text-xs text-orange-600 font-semibold">{flight.stops} stop(s)</p>
              )}
            </div>
          </div>

          {/* Arrival */}
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-800">{flight.arrivalTime}</p>
            <p className="text-lg font-semibold text-gray-600 mt-1">{flight.destinationCode}</p>
            <p className="text-sm text-gray-500">{flight.destination}</p>
          </div>
        </div>

        {/* Seats Available */}
        <div className="mb-4">
          {flight.availableSeats <= 10 ? (
            <p className="text-sm text-red-600 font-semibold">
              Only {flight.availableSeats} seats left!
            </p>
          ) : (
            <p className="text-sm text-gray-600">
              {flight.availableSeats} seats available
            </p>
          )}
        </div>

        {/* Price and Book Button */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div>
            <p className="text-sm text-gray-500">Price per passenger</p>
            <p className="text-3xl font-bold text-[#5C0A2B]">
              ${flight.price}
            </p>
          </div>
          <button
            onClick={() => onSelect(flight)}
            className="bg-gradient-to-r from-[#5C0A2B] to-[#8B1538] text-white px-8 py-3 rounded-lg font-bold hover:from-[#4A0822] hover:to-[#6F1029] transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Select Flight
          </button>
        </div>
      </div>
    </div>
  );
}
