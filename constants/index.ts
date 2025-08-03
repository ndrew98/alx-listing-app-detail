import { PropertyProps } from '@/interfaces';

export const BASE_API_URL = 'https://api.example.com';
export const DEFAULT_LISTING_IMAGE = '/assets/placeholder.jpg';

export const PROPERTYLISTINGSAMPLE: PropertyProps []  =  [
  {
    name: "Villa Arrecife Beach House",
    address: {
      state: "Seminyak",
      city: "Bali",
      country: "Indonesia"
    },
    rating: 4.89,
    category: ["Luxury Villa", "Pool", "Free Parking"],
    price: 3200,
    offers: {
      bed: "3",
      shower: "3",
      occupants: "4-6"
    },
    image: "/assets/propImage1.png",
    discount: "",
    description: "Experience luxury living in this stunning beachfront villa in Seminyak. This property offers breathtaking ocean views, a private pool, and direct beach access. The villa features modern amenities and traditional Balinese architecture, creating the perfect blend of comfort and culture.",
    images: [
      "/assets/propImage1.png",
      "/assets/propImage2.png",
      "/assets/propImage1.png",
      "/assets/propImage2.png"
    ],
    amenities: ["Private Pool", "Free WiFi", "Air Conditioning", "Beach Access", "Kitchen", "Free Parking", "Garden", "Terrace"],
    reviews: [
      {
        name: "Sarah M.",
        avatar: "/assets/alx_logo.png",
        rating: 5,
        comment: "Amazing villa with incredible views! The host was super responsive and the location couldn't be better. Will definitely be back!",
        date: "July 2024"
      },
      {
        name: "John D.",
        avatar: "/assets/alx_logo.png",
        rating: 5,
        comment: "Perfect for our family vacation. The kids loved the pool and the beach was just steps away. Highly recommend!",
        date: "June 2024"
      },
      {
        name: "Emily R.",
        avatar: "/assets/alx_logo.png",
        rating: 4,
        comment: "Beautiful property with great amenities. The only minor issue was the Wi-Fi could be stronger, but overall an excellent stay.",
        date: "May 2024"
      }
    ]
  },
  {
    name: "Mountain Escape Chalet",
    address: {
      state: "Aspen",
      city: "Colorado",
      country: "USA"
    },
    rating: 4.70,
    category: ["Mountain View", "Fireplace", "Self Checkin"],
    price: 1800,
    offers: {
      bed: "4",
      shower: "2",
      occupants: "5-7"
    },
    image: "/assets/propImage2.png",
    discount: "30",
    description: "Escape to the mountains in this cozy chalet featuring breathtaking alpine views and rustic charm. Perfect for families or groups seeking adventure and relaxation in equal measure.",
    images: [
      "/assets/propImage2.png",
      "/assets/propImage1.png",
      "/assets/propImage2.png",
      "/assets/propImage1.png"
    ],
    amenities: ["Mountain View", "Fireplace", "Free WiFi", "Kitchen", "Heating", "Self Checkin", "Ski Storage", "Hot Tub"],
    reviews: [
      {
        name: "Mike T.",
        avatar: "/assets/alx_logo.png",
        rating: 5,
        comment: "Incredible mountain views and cozy atmosphere. The fireplace was perfect for cold evenings!",
        date: "December 2023"
      },
      {
        name: "Lisa K.",
        avatar: "/assets/alx_logo.png",
        rating: 4,
        comment: "Great location for skiing. The chalet has everything you need for a mountain getaway.",
        date: "January 2024"
      }
    ]
  },
  {
    name: "Cozy Desert Retreat",
    address: {
      state: "Palm Springs",
      city: "California",
      country: "USA"
    },
    rating: 4.92,
    category: ["Desert View", "Pet Friendly", "Self Checkin"],
    price: 1500,
    offers: {
      bed: "2",
      shower: "1",
      occupants: "2-3"
    },
    image: "/assets/propImage1.png",
    discount: "",
    description: "Find tranquility in this charming desert retreat with stunning mountain views and modern amenities. Perfect for couples seeking a peaceful getaway.",
    images: [
      "/assets/propImage1.png",
      "/assets/propImage2.png",
      "/assets/propImage1.png",
      "/assets/propImage2.png"
    ],
    amenities: ["Desert View", "Pet Friendly", "Self Checkin", "Air Conditioning", "Free WiFi", "Kitchen", "Patio"],
    reviews: [
      {
        name: "David L.",
        avatar: "/assets/alx_logo.png",
        rating: 5,
        comment: "Perfect desert escape! The views were incredible and the space was very comfortable.",
        date: "March 2024"
      }
    ]
  },
  {
    name: "City Lights Penthouse",
    address: {
      state: "New York",
      city: "New York",
      country: "USA"
    },
    rating: 4.85,
    category: ["City View", "Free WiFi", "24h Checkin"],
    price: 4500,
    offers: {
      bed: "2",
      shower: "2",
      occupants: "2-4"
    },
    image: "/assets/propImage2.png",
    discount: "15",
    description: "Experience luxury city living in this stunning penthouse with panoramic skyline views and premium amenities.",
    images: [
      "/assets/propImage2.png",
      "/assets/propImage1.png",
      "/assets/propImage2.png",
      "/assets/propImage1.png"
    ],
    amenities: ["City View", "Free WiFi", "24h Checkin", "Gym Access", "Rooftop Terrace", "Concierge", "Parking"],
    reviews: [
      {
        name: "Jennifer W.",
        avatar: "/assets/alx_logo.png",
        rating: 5,
        comment: "Amazing city views and luxurious amenities. The perfect urban retreat!",
        date: "April 2024"
      }
    ]
  },
  {
    name: "Riverside Cabin",
    address: {
      state: "Queenstown",
      city: "Otago",
      country: "New Zealand"
    },
    rating: 4.77,
    category: ["Riverside", "Private Dock", "Free Kayaks"],
    price: 2800,
    offers: {
      bed: "3",
      shower: "2",
      occupants: "4-6"
    },
    image: "/assets/propImage1.png",
    discount: "20"
  },
  {
    name: "Modern Beachfront Villa",
    address: {
      state: "Sidemen",
      city: "Bali",
      country: "Indonesia"
    },
    rating: 4.95,
    category: ["Beachfront", "Private Pool", "Chef Service"],
    price: 5000,
    offers: {
      bed: "5",
      shower: "4",
      occupants: "8-10"
    },
    image: "/assets/propImage2.png",
    discount: ""
  },
  {
    name: "Lakeside Chalet",
    address: {
      state: "Banff",
      city: "Alberta",
      country: "Canada"
    },
    rating: 4.65,
    category: ["Lakeside", "Mountain View", "Hiking Trails"],
    price: 2300,
    offers: {
      bed: "3",
      shower: "3",
      occupants: "4-5"
    },
    image: "/assets/propImage1.png",
    discount: "10"
  },
  {
    name: "Tropical Garden Villa",
    address: {
      state: "Koh Samui",
      city: "Surat Thani",
      country: "Thailand"
    },
    rating: 4.80,
    category: ["Garden", "Free Parking", "Self Checkin"],
    price: 2750,
    offers: {
      bed: "3",
      shower: "3",
      occupants: "5-6"
    },
    image: "/assets/propImage2.png",
    discount: "25"
  },
  {
    name: "Urban Loft",
    address: {
      state: "Berlin",
      city: "Berlin",
      country: "Germany"
    },
    rating: 4.60,
    category: ["City Center", "Free WiFi", "24h Checkin"],
    price: 2000,
    offers: {
      bed: "2",
      shower: "1",
      occupants: "2-3"
    },
    image: "/assets/propImage1.png",
    discount: ""
  },
  {
    name: "Secluded Forest Cabin",
    address: {
      state: "Whistler",
      city: "British Columbia",
      country: "Canada"
    },
    rating: 4.72,
    category: ["Secluded", "Hot Tub", "Self Checkin"],
    price: 2600,
    offers: {
      bed: "4",
      shower: "2",
      occupants: "5-7"
    },
    image: "/assets/propImage2.png",
    discount: "40"
  },
  {
    name: "Cliffside Villa",
    address: {
      state: "Amalfi",
      city: "Salerno",
      country: "Italy"
    },
    rating: 4.93,
    category: ["Cliffside", "Infinity Pool", "Sea View"],
    price: 6000,
    offers: {
      bed: "4",
      shower: "4",
      occupants: "6-8"
    },
    image: "/assets/propImage1.png",
    discount: "50"
  },
  {
    name: "Coastal Escape Villa",
    address: {
      state: "Noosa",
      city: "Queensland",
      country: "Australia"
    },
    rating: 4.83,
    category: ["Beachfront", "Pet Friendly", "Free Parking"],
    price: 3400,
    offers: {
      bed: "3",
      shower: "3",
      occupants: "4-6"
    },
    image: "/assets/propImage2.png",
    discount: ""
  },
  {
    name: "Historical Villa",
    address: {
      state: "Florence",
      city: "Tuscany",
      country: "Italy"
    },
    rating: 4.67,
    category: ["Historical", "Free Breakfast", "Self Checkin"],
    price: 2700,
    offers: {
      bed: "2",
      shower: "2",
      occupants: "2-4"
    },
    image: "/assets/propImage1.png",
    discount: "35"
  },
  {
    name: "Downtown Apartment",
    address: {
      state: "Tokyo",
      city: "Tokyo",
      country: "Japan"
    },
    rating: 4.81,
    category: ["City Center", "Free WiFi", "Public Transport"],
    price: 2200,
    offers: {
      bed: "1",
      shower: "1",
      occupants: "2"
    },
    image: "/assets/propImage2.png",
    discount: ""
  },
  {
    name: "Luxury Safari Lodge",
    address: {
      state: "Serengeti",
      city: "Mara",
      country: "Tanzania"
    },
    rating: 4.97,
    category: ["Safari", "Guided Tours", "Free Breakfast"],
    price: 4500,
    offers: {
      bed: "4",
      shower: "4",
      occupants: "6-8"
    },
    image: "/assets/propImage1.png",
    discount: "20"
  },
  {
    name: "Countryside Cottage",
    address: {
      state: "Cotswolds",
      city: "Gloucestershire",
      country: "UK"
    },
    rating: 4.58,
    category: ["Countryside", "Fireplace", "Self Checkin"],
    price: 1800,
    offers: {
      bed: "2",
      shower: "1",
      occupants: "2-4"
    },
    image: "/assets/propImage2.png",
    discount: "25"
  },
  {
    name: "Riverfront Mansion",
    address: {
      state: "Paris",
      city: "Île-de-France",
      country: "France"
    },
    rating: 4.86,
    category: ["Riverfront", "Private Garden", "Self Checkin"],
    price: 5000,
    offers: {
      bed: "4",
      shower: "3",
      occupants: "6-8"
    },
    image: "/assets/propImage1.png",
    discount: "30"
  },
  {
    name: "Ski Chalet",
    address: {
      state: "Zermatt",
      city: "Valais",
      country: "Switzerland"
    },
    rating: 4.75,
    category: ["Mountain View", "Ski Access", "Fireplace"],
    price: 3900,
    offers: {
      bed: "3",
      shower: "3",
      occupants: "4-5"
    },
    image: "/assets/propImage2.png",
    discount: ""
  },
  {
    name: "Island Paradise Villa",
    address: {
      state: "Mahe",
      city: "Victoria",
      country: "Seychelles"
    },
    rating: 4.98,
    category: ["Beachfront", "Private Pool", "Chef Service"],
    price: 6500,
    offers: {
      bed: "5",
      shower: "5",
      occupants: "8-10"
    },
    image: "/assets/propImage1.png",
    discount: "60"
  },
  {
    name: "Clifftop Retreat",
    address: {
      state: "Cape Town",
      city: "Western Cape",
      country: "South Africa"
    },
    rating: 4.78,
    category: ["Ocean View", "Private Pool", "Self Checkin"],
    price: 4100,
    offers: {
      bed: "3",
      shower: "3",
      occupants: "4-5"
    },
    image: "/assets/propImage2.png",
    discount: ""
  }
];