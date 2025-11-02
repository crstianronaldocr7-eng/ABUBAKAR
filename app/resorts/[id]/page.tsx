import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { resorts } from '@/data/resorts';
import BookingForm from '@/components/BookingForm';

interface ResortPageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateStaticParams() {
  return resorts.map((resort) => ({
    id: resort.id,
  }));
}

export default async function ResortPage({ params }: ResortPageProps) {
  const { id } = await params;
  const resort = resorts.find(r => r.id === id);

  if (!resort) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/#resorts" className="hover:text-blue-600 transition-colors">
              Resorts
            </Link>
            <span>/</span>
            <span className="text-gray-900">{resort.name}</span>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="relative h-96 md:h-[500px] rounded-xl overflow-hidden">
            <Image
              src={resort.images[0]}
              alt={resort.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {resort.images.slice(1).map((image, index) => (
              <div key={index} className="relative h-44 md:h-60 rounded-xl overflow-hidden">
                <Image
                  src={image}
                  alt={`${resort.name} - Image ${index + 2}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Title and Location */}
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
                {resort.name}
              </h1>
              <div className="flex items-center space-x-4 text-gray-600">
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{resort.location}, {resort.country}</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-yellow-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-semibold">{resort.rating}</span>
                  <span className="ml-1">({resort.reviews} reviews)</span>
                </div>
              </div>
            </div>

            {/* Quick Info */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="border-r border-gray-200">
                  <div className="text-2xl font-bold text-gray-900">{resort.guests}</div>
                  <div className="text-sm text-gray-600">Guests</div>
                </div>
                <div className="border-r border-gray-200">
                  <div className="text-2xl font-bold text-gray-900">{resort.bedrooms}</div>
                  <div className="text-sm text-gray-600">Bedrooms</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{resort.bathrooms}</div>
                  <div className="text-sm text-gray-600">Bathrooms</div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About this resort</h2>
              <p className="text-gray-700 leading-relaxed">{resort.description}</p>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {resort.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Guest Reviews</h2>
              
              <div className="space-y-6">
                {/* Sample Review 1 */}
                <div className="border-b border-gray-200 pb-6">
                  <div className="flex items-center mb-3">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                      JD
                    </div>
                    <div className="ml-4">
                      <div className="font-semibold text-gray-900">John Doe</div>
                      <div className="text-sm text-gray-600">March 2025</div>
                    </div>
                    <div className="ml-auto flex items-center">
                      <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="ml-1 font-semibold">5.0</span>
                    </div>
                  </div>
                  <p className="text-gray-700">
                    Absolutely stunning property! The views were breathtaking and the amenities exceeded our expectations. 
                    The staff was incredibly helpful and made our stay unforgettable. Highly recommend!
                  </p>
                </div>

                {/* Sample Review 2 */}
                <div className="border-b border-gray-200 pb-6">
                  <div className="flex items-center mb-3">
                    <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                      SM
                    </div>
                    <div className="ml-4">
                      <div className="font-semibold text-gray-900">Sarah Miller</div>
                      <div className="text-sm text-gray-600">February 2025</div>
                    </div>
                    <div className="ml-auto flex items-center">
                      <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="ml-1 font-semibold">4.8</span>
                    </div>
                  </div>
                  <p className="text-gray-700">
                    Perfect getaway for our family vacation. The resort had everything we needed and more. 
                    The location was ideal and we loved the privacy. Will definitely be coming back!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Form */}
          <div className="lg:col-span-1">
            <BookingForm resortName={resort.name} pricePerNight={resort.price} />
          </div>
        </div>
      </section>
    </main>
  );
}
