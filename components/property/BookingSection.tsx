import React, { useState } from "react";

interface BookingSectionProps {
  price: number;
}

const BookingSection: React.FC<BookingSectionProps> = ({ price }) => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const nights = calculateNights();
  const subtotal = price * nights;
  const serviceFee = subtotal * 0.1; // 10% service fee
  const total = subtotal + serviceFee;

  return (
    <div className="bg-white p-6 shadow-lg rounded-lg border sticky top-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-2xl font-bold">${price.toLocaleString()}</span>
          <span className="text-gray-600 ml-1">night</span>
        </div>
        <div className="flex items-center">
          <span className="text-yellow-500">★</span>
          <span className="ml-1 font-medium">4.89</span>
          <span className="text-gray-500 ml-1">·</span>
          <span className="text-gray-500 ml-1 underline cursor-pointer">
            155 reviews
          </span>
        </div>
      </div>

      <div className="border rounded-lg">
        <div className="grid grid-cols-2 border-b">
          <div className="p-3 border-r">
            <label className="block text-xs font-semibold uppercase tracking-wide mb-1">
              Check-in
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full text-sm focus:outline-none"
            />
          </div>
          <div className="p-3">
            <label className="block text-xs font-semibold uppercase tracking-wide mb-1">
              Checkout
            </label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full text-sm focus:outline-none"
            />
          </div>
        </div>
        <div className="p-3">
          <label className="block text-xs font-semibold uppercase tracking-wide mb-1">
            Guests
          </label>
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full text-sm focus:outline-none"
          >
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>
                {num} guest{num > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button className="w-full bg-gradient-to-r from-pink-500 to-red-500 text-white py-3 rounded-lg font-semibold mt-4 hover:from-pink-600 hover:to-red-600 transition-colors">
        Reserve
      </button>

      <p className="text-center text-gray-600 text-sm mt-2">
        You won&apos;t be charged yet
      </p>

      {nights > 0 && (
        <div className="mt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="underline">
              ${price.toLocaleString()} x {nights} nights
            </span>
            <span>${subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="underline">Service fee</span>
            <span>${serviceFee.toLocaleString()}</span>
          </div>
          <hr className="my-2" />
          <div className="flex justify-between font-semibold">
            <span>Total before taxes</span>
            <span>${total.toLocaleString()}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingSection;
