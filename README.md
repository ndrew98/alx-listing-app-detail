# ALX Listing App - Property Detail Page

A modern property listing application with detailed property pages, built using Next.js, TypeScript, and Tailwind CSS.

## 🚀 Features

### Property Detail Page Implementation

- **Dynamic routing** with `/property/[id]` structure
- **Responsive image gallery** with hover effects
- **Tabbed interface** for content organization (Description, Amenities, Reviews)
- **Interactive booking section** with date pickers and price calculation
- **Review system** with star ratings and user avatars
- **Mobile-first responsive design**

### Technical Features

- ⚙️ Next.js 15+ with App Router
- 📦 TypeScript interfaces for type safety
- 🎨 TailwindCSS styling with responsive design
- 🧩 Reusable UI components (`PropertyDetail`, `BookingSection`, `ReviewSection`)
- 🗂️ Clean folder structure for scalability
- 📱 Mobile-responsive design across all devices

## 📁 Folder Structure

components/
├── property/
│   ├── PropertyDetail.tsx    # Main property detail component
│   ├── BookingSection.tsx    # Booking form and pricing
│   └── ReviewSection.tsx     # Reviews display
├── layouts/
│   └── Layout.tsx           # Main layout wrapper
└── common/
    ├── Button.tsx
    └── Card.tsx

pages/
├── property/
│   └── [id].tsx             # Dynamic property page
└── index.tsx                # Home page with property listings

interfaces/
└── index.ts                 # TypeScript interfaces (PropertyProps, Review, etc.)

constants/
└── index.ts                 # Sample property data with reviews and amenities

public/assets/               # Static images and icons
    assets/               # Static images and icons
``` `markdown

## 🎨 Component Architecture

### PropertyDetail Component

- Property header with name, rating, and location
- Responsive 5-image grid layout
- Tabbed content system (About, Amenities, Reviews)
- Integration with booking and review sections

### BookingSection Component

- Sticky positioning on desktop
- Date picker for check-in/check-out
- Guest selection dropdown
- Dynamic pricing calculation
- Service fee calculation

### ReviewSection Component

- Star rating display
- User avatar integration
- Responsive review grid
- Review pagination support

perl
Copy
Edit

## 🛠️ Run Locally

```bash
npm install
npm run dev
App will be available at http://localhost:3000


### ReviewSection Component
Andrew

📚 Tech Stack
Next.js 13+

React 18+

TypeScript

TailwindCSS

ESLint

yaml
Copy
Edit

---
