import React, { useState } from "react";
import Image from "next/image";
import { PropertyProps } from "@/interfaces/index";
import BookingSection from "./BookingSection";
import ReviewSection from "./ReviewSection";

interface PropertyDetailProps {
  property: PropertyProps;
}

const PropertyDetail: React.FC<PropertyDetailProps> = ({ property }) => {
  const [activeTab, setActiveTab] = useState<
    "description" | "amenities" | "reviews"
  >("description");

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`${
              star <= rating ? "text-yellow-500" : "text-gray-300"
            }`}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  const defaultImages = [
    property.image,
    property.image,
    property.image,
    property.image,
  ];

  const imagesToShow =
    property.images && property.images.length > 0
      ? property.images.slice(0, 5)
      : defaultImages;

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          {property.name}
        </h1>
        <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-2 md:space-y-0">
          <div className="flex items-center space-x-2">
            {renderStars(property.rating)}
            <span className="font-medium">{property.rating}</span>
            <span className="text-gray-500">·</span>
            <span className="text-gray-500 underline cursor-pointer">
              {property.reviews?.length || 0} reviews
            </span>
          </div>
          <span className="text-gray-600">
            {property.address.city}, {property.address.state},{" "}
            {property.address.country}
          </span>
        </div>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-8 rounded-xl overflow-hidden">
        <div className="md:col-span-2 md:row-span-2">
          <Image
            src={imagesToShow[0]}
            alt={property.name}
            width={600}
            height={400}
            className="w-full h-64 md:h-full object-cover hover:brightness-95 transition-all cursor-pointer"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/assets/alx_logo.png";
            }}
          />
        </div>
        <div className="hidden md:block">
          <Image
            src={imagesToShow[1]}
            alt={`${property.name} view 2`}
            width={300}
            height={200}
            className="w-full h-full object-cover hover:brightness-95 transition-all cursor-pointer"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/assets/alx_logo.png";
            }}
          />
        </div>
        <div className="hidden md:block">
          <Image
            src={imagesToShow[2]}
            alt={`${property.name} view 3`}
            width={300}
            height={200}
            className="w-full h-full object-cover hover:brightness-95 transition-all cursor-pointer"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/assets/alx_logo.png";
            }}
          />
        </div>
        <div className="hidden md:block">
          <Image
            src={imagesToShow[3]}
            alt={`${property.name} view 4`}
            width={300}
            height={200}
            className="w-full h-full object-cover hover:brightness-95 transition-all cursor-pointer"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/assets/alx_logo.png";
            }}
          />
        </div>
        <div className="hidden md:block relative">
          <Image
            src={imagesToShow[4] || imagesToShow[0]}
            alt={`${property.name} view 5`}
            width={300}
            height={200}
            className="w-full h-full object-cover hover:brightness-95 transition-all cursor-pointer"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/assets/alx_logo.png";
            }}
          />
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center cursor-pointer hover:bg-opacity-30 transition-all">
            <span className="text-white font-semibold">Show all photos</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* Property Info */}
          <div className="border-b pb-6 mb-6">
            <h2 className="text-xl font-semibold mb-2">
              Entire villa hosted by Host
            </h2>
            <div className="flex items-center space-x-4 text-gray-600">
              <span>{property.offers.occupants} guests</span>
              <span>·</span>
              <span>{property.offers.bed} bedrooms</span>
              <span>·</span>
              <span>{property.offers.shower} bathrooms</span>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b mb-6">
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab("description")}
                className={`py-2 border-b-2 font-medium text-sm ${
                  activeTab === "description"
                    ? "border-gray-900 text-gray-900"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                About this place
              </button>
              <button
                onClick={() => setActiveTab("amenities")}
                className={`py-2 border-b-2 font-medium text-sm ${
                  activeTab === "amenities"
                    ? "border-gray-900 text-gray-900"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                What this place offers
              </button>
              <button
                onClick={() => setActiveTab("reviews")}
                className={`py-2 border-b-2 font-medium text-sm ${
                  activeTab === "reviews"
                    ? "border-gray-900 text-gray-900"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Reviews
              </button>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="mb-8">
            {activeTab === "description" && (
              <div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {property.description ||
                    "Welcome to this beautiful property! Experience luxury and comfort in this stunning accommodation that offers modern amenities and exceptional service."}
                </p>
                <button className="text-gray-900 underline font-medium">
                  Show more
                </button>
              </div>
            )}

            {activeTab === "amenities" && (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(property.amenities || property.category).map(
                    (amenity, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-3 py-2"
                      >
                        <span className="text-gray-600">✓</span>
                        <span className="text-gray-900">{amenity}</span>
                      </div>
                    )
                  )}
                </div>
                <button className="mt-6 border border-gray-900 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                  Show all amenities
                </button>
              </div>
            )}

            {activeTab === "reviews" && property.reviews && (
              <ReviewSection
                reviews={property.reviews}
                rating={property.rating}
              />
            )}
          </div>
        </div>

        {/* Booking Section */}
        <div className="lg:col-span-1">
          <BookingSection price={property.price} />
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
