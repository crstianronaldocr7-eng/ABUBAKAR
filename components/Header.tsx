import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-[#5C0A2B] to-[#8B1538] shadow-lg sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-playfair)' }}>
              Qatar Airways
            </span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-white hover:text-gray-200 transition-colors">
              Home
            </Link>
            <Link href="/#flights" className="text-white hover:text-gray-200 transition-colors">
              Flights
            </Link>
            <Link href="/#destinations" className="text-white hover:text-gray-200 transition-colors">
              Destinations
            </Link>
            <Link href="/#contact" className="text-white hover:text-gray-200 transition-colors">
              Contact
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <button className="hidden md:block px-4 py-2 text-white hover:text-gray-200 transition-colors">
              Sign In
            </button>
            <button className="px-6 py-2 bg-white text-[#5C0A2B] rounded-lg hover:bg-gray-100 transition-colors font-semibold">
              My Bookings
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
