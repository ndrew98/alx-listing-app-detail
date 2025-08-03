import React from "react";
import Image from "next/image";
import { Review } from "@/interfaces";

interface ReviewSectionProps {
  reviews: Review[];
  rating: number;
}

const ReviewSection: React.FC<ReviewSectionProps> = ({ reviews, rating }) => {
  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`text-yellow-500 ${
              star <= rating ? "text-yellow-500" : "text-gray-300"
            }`}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="mt-8">
      <div className="flex items-center mb-6">
        <span className="text-yellow-500 text-xl mr-2">★</span>
        <span className="text-2xl font-semibold">{rating}</span>
        <span className="text-gray-500 ml-2">·</span>
        <span className="text-gray-500 ml-2">{reviews.length} reviews</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map((review, index) => (
          <div key={index} className="space-y-3">
            <div className="flex items-center space-x-3">
              <Image
                src={review.avatar}
                alt={review.name}
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "/assets/alx_logo.png";
                }}
              />
              <div>
                <p className="font-semibold text-gray-900">{review.name}</p>
                <p className="text-sm text-gray-500">{review.date}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {renderStars(review.rating)}
            </div>
            <p className="text-gray-700 leading-relaxed">{review.comment}</p>
          </div>
        ))}
      </div>

      <button className="mt-6 border border-gray-900 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
        Show all {reviews.length} reviews
      </button>
    </div>
  );
};

export default ReviewSection;
