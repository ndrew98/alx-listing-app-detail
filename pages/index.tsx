import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { PROPERTYLISTINGSAMPLE } from "@/constants/index";

export default function Home() {
  return (
    <>
      <Head>
        <title>ALX Listing App</title>
      </Head>
      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="relative h-96 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="absolute inset-0 bg-black bg-opacity-60" />
          <Image
            src="/assets/hero.png"
            alt="Hero Background"
            fill
            className="object-cover opacity-50"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/assets/alx_logo.png";
            }}
          />
          <div className="relative z-10 container mx-auto px-4 h-full flex items-center justify-center">
            <div className="text-center text-white">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                {/* Find your favorite place here! */}
              </h1>
              <p className="text-lg md:text-xl mb-8">
                {/* The best prices for over 2 million properties worldwide. */}
              </p>
            </div>
          </div>
        </div>

        {/* Property Listings */}
        <div className="container mx-auto px-4 py-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Featured Properties
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {PROPERTYLISTINGSAMPLE.slice(0, 8).map((property, index) => (
              <Link
                key={index}
                href={`/property/${encodeURIComponent(property.name)}`}
                className="group cursor-pointer"
              >
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48">
                    <Image
                      src={property.image}
                      alt={property.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "/assets/alx_logo.png";
                      }}
                    />
                    {property.discount && (
                      <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                        -{property.discount}%
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 truncate">
                        {property.name}
                      </h3>
                      <div className="flex items-center">
                        <span className="text-yellow-500">★</span>
                        <span className="ml-1 text-sm">{property.rating}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">
                      {property.address.city}, {property.address.country}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-500">
                        {property.offers.bed} bed · {property.offers.shower}{" "}
                        bath
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-lg">
                          ${property.price.toLocaleString()}
                        </span>
                        <span className="text-gray-500 text-sm">/night</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
