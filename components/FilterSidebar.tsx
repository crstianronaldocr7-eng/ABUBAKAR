"use client";

interface FilterSidebarProps {
  onFilterChange: (filters: FilterState) => void;
  filters: FilterState;
}

export interface FilterState {
  priceRange: [number, number];
  guests: number;
  bedrooms: number;
  amenities: string[];
}

const allAmenities = [
  "Private Pool",
  "Ocean View",
  "WiFi",
  "Air Conditioning",
  "Kitchen",
  "Beach Access",
  "Mountain View",
  "Hot Tub",
  "Fireplace",
];

export default function FilterSidebar({ onFilterChange, filters }: FilterSidebarProps) {
  const updateFilter = (key: keyof FilterState, value: any) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const toggleAmenity = (amenity: string) => {
    const newAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter(a => a !== amenity)
      : [...filters.amenities, amenity];
    updateFilter('amenities', newAmenities);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Filters</h2>
      
      {/* Price Range */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Price Range (per night)
        </label>
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="2000"
            step="50"
            value={filters.priceRange[1]}
            onChange={(e) => updateFilter('priceRange', [0, parseInt(e.target.value)])}
            className="w-full accent-blue-600"
          />
          <div className="flex justify-between text-sm text-gray-600">
            <span>${filters.priceRange[0]}</span>
            <span>${filters.priceRange[1]}+</span>
          </div>
        </div>
      </div>

      {/* Guests */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Guests
        </label>
        <select
          value={filters.guests}
          onChange={(e) => updateFilter('guests', parseInt(e.target.value))}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value={0}>Any</option>
          <option value={2}>2+ guests</option>
          <option value={4}>4+ guests</option>
          <option value={6}>6+ guests</option>
          <option value={8}>8+ guests</option>
        </select>
      </div>

      {/* Bedrooms */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Bedrooms
        </label>
        <select
          value={filters.bedrooms}
          onChange={(e) => updateFilter('bedrooms', parseInt(e.target.value))}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value={0}>Any</option>
          <option value={1}>1+ bedroom</option>
          <option value={2}>2+ bedrooms</option>
          <option value={3}>3+ bedrooms</option>
          <option value={4}>4+ bedrooms</option>
        </select>
      </div>

      {/* Amenities */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Amenities
        </label>
        <div className="space-y-2">
          {allAmenities.map((amenity) => (
            <label key={amenity} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={filters.amenities.includes(amenity)}
                onChange={() => toggleAmenity(amenity)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">{amenity}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={() => onFilterChange({
          priceRange: [0, 2000],
          guests: 0,
          bedrooms: 0,
          amenities: [],
        })}
        className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
      >
        Reset Filters
      </button>
    </div>
  );
}
