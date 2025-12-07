# Studio Music Booking - Frontend Application

A professional, full-featured music studio booking platform built with Next.js 14, TypeScript, and shadcn/ui.

##  Features

### Completed Features
-  **Modern Homepage** with hero section, featured studios, why choose us, how it works, and CTA sections
-  **Responsive Header & Footer** with authentication state management
-  **Mock API System** - Fully functional mock data for development without backend
-  **Type-Safe Development** - Complete TypeScript interfaces for all data models
-  **State Management** - Zustand stores for auth and booking management
-  **API Abstraction Layer** - Easy switching between mock and real API
-  **Studio Card Component** - Reusable, feature-rich studio display cards
-  **Authentication Flow** - Login/logout with persistent state

### In Progress
-  Studios list page with filters and sorting
-  Studio detail page with full information
-  Multi-step booking flow
-  Payment integration pages
-  Profile and booking history pages
-  Form validation with React Hook Form + Zod

##  Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: Zustand with persist middleware
- **Form Handling**: React Hook Form + Zod (ready to implement)
- **HTTP Client**: Axios with interceptors
- **Date Handling**: date-fns
- **Notifications**: Sonner (toast notifications)
- **Icons**: Lucide React

##  Project Structure

```
studio-rent-app/
 app/                      # Next.js app directory
    layout.tsx           # Root layout with providers
    page.tsx             # Homepage
 components/
    ui/                  # shadcn/ui components
    layout/              # Header, Footer
    studios/             # StudioCard, etc.
    booking/             # Booking components (TBD)
    payment/             # Payment components (TBD)
    shared/              # Shared components (TBD)
 lib/
    api/                 # API service layer
       client.ts       # Axios client with interceptors
       studios.ts      # Studios API
       bookings.ts     # Bookings API
       payments.ts     # Payments API
       auth.ts         # Auth API
    mock/                # Mock data and API
       studios.ts      # Mock studio data
       bookings.ts     # Mock booking data
       users.ts        # Mock user data
       api.ts          # Mock API functions
    store/               # Zustand stores
       authStore.ts    # Authentication state
       bookingStore.ts # Booking state
    utils/               # Utility functions
        formatters.ts   # Format currency, date, etc.
 types/                   # TypeScript type definitions
    studio.ts
    booking.ts
    payment.ts
    user.ts
    index.ts
 config/
    constants.ts         # App configuration
 .env.local               # Environment variables
 .env.example             # Environment template
```

##  Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Git

### Installation

1. **Clone the repository** (or use existing project):
   ```bash
   cd studio-rent-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3001/api
   NEXT_PUBLIC_USE_MOCK=true  # Set to true for mock data
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   NEXT_PUBLIC_APP_NAME=Studio Music Booking
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

##  Development with Mock Data

The application is configured to use mock data by default, allowing frontend development without a backend.

### How Mock Data Works

1. **Mock API Layer** (`lib/mock/api.ts`):
   - Simulates real API with network delays
   - Implements all CRUD operations
   - Generates realistic data (availability, time slots, etc.)

2. **API Switching** (`config/constants.ts`):
   ```typescript
   const USE_MOCK_API = process.env.NEXT_PUBLIC_USE_MOCK === 'true';
   ```

3. **To Switch to Real API**:
   - Set `NEXT_PUBLIC_USE_MOCK=false` in `.env.local`
   - Ensure backend API is running
   - Update `NEXT_PUBLIC_API_URL` to your backend URL

### Mock Data Includes

- **4 Studios** with different types:
  - Studio A - Premium
  - Studio B - Recording Pro
  - Studio C - Band Practice
  - Studio D - Podcast & Content

- **Mock Bookings** for testing
- **Mock User** for authentication (email: user@example.com, password: password)

##  API Endpoints (For Backend Integration)

When switching to real API, ensure your backend implements:

### Studios
- `GET /studios` - List all studios with pagination
- `GET /studios/:id` - Get studio details
- `GET /studios/:id/availability` - Check availability

### Bookings
- `GET /bookings` - User's bookings
- `GET /bookings/:id` - Booking details
- `POST /bookings` - Create booking
- `PATCH /bookings/:id` - Update booking
- `DELETE /bookings/:id` - Cancel booking

### Payments
- `POST /payments` - Create payment
- `GET /payments/:id` - Payment details
- `GET /payments/:id/status` - Check payment status

### Auth
- `POST /auth/register` - Register user
- `POST /auth/login` - Login
- `POST /auth/logout` - Logout
- `GET /auth/me` - Get current user
- `PATCH /auth/profile` - Update profile

##  UI Components

### shadcn/ui Components Installed

- Layout: Card, Separator, Sheet
- Forms: Button, Input, Textarea, Checkbox, RadioGroup, Select, Switch, Label, Form, Slider
- Display: Table, Badge, Avatar, Progress, Skeleton, Tabs, Accordion, Calendar
- Feedback: Alert, AlertDialog, Dialog, Toast (Sonner), Popover, Tooltip
- Navigation: Pagination, Breadcrumb, DropdownMenu
- Other: ScrollArea, AspectRatio, Carousel

##  Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npx tsc --noEmit    # Type check
```

##  Environment Variables

### Required

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_USE_MOCK=true
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Studio Music Booking
```

### Optional (Payment Gateway - TBD)

```env
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=
NEXT_PUBLIC_MIDTRANS_ENVIRONMENT=sandbox
```

##  Type Definitions

All data models are fully typed in `types/` directory:

- **Studio**: Complete studio information with facilities, equipment, availability
- **Booking**: Booking details with status tracking
- **Payment**: Payment information and status
- **User**: User profile and authentication data

##  Next Steps (To Complete)

1. **Studios List Page** (`/studios`)
   - Filter by price, capacity, facilities
   - Sort by rating, price, name
   - Pagination

2. **Studio Detail Page** (`/studios/[id]`)
   - Image gallery with lightbox
   - Full studio information
   - Availability calendar
   - Reviews section
   - Sticky booking widget

3. **Booking Flow** (`/booking/[studioId]`)
   - Multi-step form
   - Date & time selection
   - User information
   - Booking summary

4. **Payment Pages** (`/payment/[bookingId]`)
   - Payment method selection
   - Payment processing
   - Success/failure pages

5. **Auth Pages** (`/login`, `/register`)
   - Login form with validation
   - Registration form
   - Password strength indicator

6. **Profile Pages** (`/profile`)
   - User profile management
   - Booking history
   - Payment history

##  Backend Integration Guide

### For Backend Developers

1. **API Contract**: Review `types/` directory for request/response formats
2. **Error Codes**: Implement error codes from `config/constants.ts`
3. **Authentication**: Use JWT tokens in `Authorization: Bearer <token>` header
4. **Date Format**: Use ISO 8601 format (YYYY-MM-DD for dates, HH:mm for times)

### Testing Integration

1. Update `.env.local`: `NEXT_PUBLIC_USE_MOCK=false`
2. Set correct `NEXT_PUBLIC_API_URL`
3. Test each endpoint individually
4. Check error handling

##  Screenshots

(Add screenshots when pages are complete)

##  Known Issues / TODO

- [ ] Complete remaining pages (studios list, detail, booking, payment, auth, profile)
- [ ] Add form validation schemas with Zod
- [ ] Implement payment gateway integration (Midtrans/Xendit)
- [ ] Add loading states and skeletons
- [ ] Implement error boundaries
- [ ] Add SEO metadata for all pages
- [ ] Mobile responsiveness testing
- [ ] Accessibility audit

##  License

This project is for demonstration purposes.

##  Development Status

**Current Phase**: Foundation Complete 
**Next Phase**: Core Features Implementation 

---

Built with  using Next.js and shadcn/ui
