# PROMPT LENGKAP: SISTEM BOOKING STUDIO MUSIK - FRONTEND ONLY

> **PENTING**: Ini adalah prompt untuk **FRONTEND DEVELOPER ONLY**. Backend akan dikerjakan oleh developer terpisah.

## RINGKASAN CEPAT

**Yang Kamu Kerjakan**:
- ✅ UI/UX dengan Next.js + TypeScript + shadcn/ui
- ✅ Responsive design (mobile-first)
- ✅ Form handling & validation
- ✅ State management
- ✅ **Konsumsi** API dari backend (bukan bikin API)
- ✅ Payment gateway frontend integration
- ✅ Mock data untuk development

**Yang BUKAN Kamu Kerjakan**:
- ❌ Database
- ❌ Server/API implementation
- ❌ Backend logic
- ❌ Authentication backend
- ❌ Email/SMS service

**Estimated Timeline**: 6 minggu (42 hari kerja)

---
Buatkan aplikasi web FRONTEND ONLY untuk sistem booking studio musik yang mencakup 4 studio dengan fitur payment gateway. 

**PENTING**: 
- Kamu HANYA mengerjakan **FRONTEND/UI/UX**
- Backend API akan dikerjakan oleh developer lain
- Fokus ke: Tampilan, User Experience, Integrasi API (konsumsi), Form handling, State management
- Gunakan **MOCK DATA** dulu untuk development sebelum backend ready
- Aplikasi harus professional, modern, dan user-friendly

---

## MOCK DATA UNTUK DEVELOPMENT

**PENTING**: Karena backend belum ready, buat mock data untuk semua entity di folder `src/lib/mock/`

### Mock Studios Data
```typescript
// src/lib/mock/studios.ts
export const mockStudios: Studio[] = [
  {
    id: "studio-1",
    name: "Studio A - Premium",
    description: "Studio musik premium dengan peralatan lengkap dan akustik terbaik. Cocok untuk recording profesional, podcast, dan band practice.",
    images: [
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800",
      "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=800",
      "https://images.unsplash.com/photo-1519508234439-4f23643125c1?w=800"
    ],
    capacity: 10,
    pricePerHour: 150000,
    facilities: [
      { id: "f1", name: "AC", icon: "wind" },
      { id: "f2", name: "WiFi", icon: "wifi" },
      { id: "f3", name: "Soundproof", icon: "volume-x" },
      { id: "f4", name: "Parking", icon: "car" }
    ],
    equipment: [
      { id: "e1", name: "Drum Set", quantity: 1, description: "Pearl Export Series" },
      { id: "e2", name: "Guitar Amplifier", quantity: 2, description: "Marshall 100W" },
      { id: "e3", name: "Microphone", quantity: 5, description: "Shure SM58" },
      { id: "e4", name: "Audio Interface", quantity: 1, description: "Focusrite Scarlett 18i20" }
    ],
    rating: 4.8,
    reviewCount: 127,
    location: {
      address: "Jl. Sudirman No. 123",
      city: "Jakarta Selatan",
      mapUrl: "https://goo.gl/maps/xxx"
    },
    availability: {
      daysOpen: [1, 2, 3, 4, 5, 6], // Monday - Saturday
      openTime: "09:00",
      closeTime: "22:00"
    },
    rules: [
      "Dilarang merokok di dalam studio",
      "Wajib melepas sepatu",
      "Bertanggung jawab atas kerusakan peralatan",
      "Booking minimal 2 jam"
    ],
    isActive: true
  },
  // ... 3 studio lainnya dengan data berbeda
];
```

### Mock Bookings Data
```typescript
// src/lib/mock/bookings.ts
export const mockBookings: Booking[] = [
  {
    id: "booking-001",
    userId: "user-1",
    studioId: "studio-1",
    studioName: "Studio A - Premium",
    date: "2024-12-15",
    startTime: "14:00",
    endTime: "16:00",
    duration: 2,
    totalPrice: 300000,
    status: "confirmed",
    paymentStatus: "paid",
    paymentId: "pay-001",
    notes: "Untuk recording album",
    createdAt: "2024-12-01T10:30:00Z",
    updatedAt: "2024-12-01T10:35:00Z"
  },
  // ... more bookings
];
```

### Mock User Data
```typescript
// src/lib/mock/users.ts
export const mockUser: User = {
  id: "user-1",
  name: "John Doe",
  email: "john@example.com",
  phone: "081234567890",
  avatar: "https://i.pravatar.cc/150?img=1",
  createdAt: "2024-01-01T00:00:00Z"
};
```

### Mock API Functions
Buat mock API functions yang meniru behavior backend:

```typescript
// src/lib/mock/api.ts
import { mockStudios, mockBookings, mockUser } from './data';

// Simulate network delay
const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  // Studios
  getStudios: async (filters?: any) => {
    await delay();
    return { data: mockStudios, total: mockStudios.length };
  },
  
  getStudioById: async (id: string) => {
    await delay();
    const studio = mockStudios.find(s => s.id === id);
    if (!studio) throw new Error('Studio not found');
    return studio;
  },
  
  getStudioAvailability: async (id: string, date: string) => {
    await delay();
    // Generate mock time slots
    const slots = generateTimeSlots(date);
    return slots;
  },
  
  // Bookings
  createBooking: async (data: CreateBookingRequest) => {
    await delay();
    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      userId: mockUser.id,
      ...data,
      status: 'pending',
      paymentStatus: 'unpaid',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return newBooking;
  },
  
  getMyBookings: async () => {
    await delay();
    return mockBookings;
  },
  
  // Auth
  login: async (email: string, password: string) => {
    await delay();
    if (email === 'user@example.com' && password === 'password') {
      return {
        user: mockUser,
        token: 'mock-jwt-token-12345'
      };
    }
    throw new Error('Invalid credentials');
  },
  
  // Payments
  createPayment: async (bookingId: string, method: string) => {
    await delay();
    return {
      id: `pay-${Date.now()}`,
      bookingId,
      amount: 300000,
      method,
      status: 'pending',
      paymentUrl: 'https://payment-gateway.example.com/mock',
      transactionId: `TRX-${Date.now()}`,
      expiredAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    };
  }
};
```

### Switch Between Mock & Real API
Buat abstraction layer yang bisa switch antara mock dan real API:

```typescript
// src/lib/api/client.ts
import { mockApi } from '../mock/api';

const USE_MOCK_API = process.env.NEXT_PUBLIC_USE_MOCK === 'true';

export const api = {
  studios: {
    getAll: USE_MOCK_API ? mockApi.getStudios : realApi.getStudios,
    getById: USE_MOCK_API ? mockApi.getStudioById : realApi.getStudioById,
    // ... etc
  },
  // ... other endpoints
};
```

Di `.env.local`:
```env
NEXT_PUBLIC_USE_MOCK=true  # Set false saat backend ready
```

---

## API CONTRACT / INTERFACE DENGAN BACKEND

**PENTING**: Koordinasi dengan backend developer untuk agree on:

### 1. Base URL & Endpoints
Pastikan backend developer tahu endpoint yang kamu butuhkan:

```typescript
// Document yang HARUS dishare ke backend dev
API_BASE_URL: /api/v1

ENDPOINTS YANG DIBUTUHKAN:

Studios:
  GET    /studios                    - List studios with filters
  GET    /studios/:id                - Studio detail
  GET    /studios/:id/availability   - Check availability
  
Bookings:
  GET    /bookings                   - User's bookings
  GET    /bookings/:id               - Booking detail
  POST   /bookings                   - Create booking
  PATCH  /bookings/:id               - Update booking
  DELETE /bookings/:id               - Cancel booking
  
Payments:
  POST   /payments                   - Create payment
  GET    /payments/:id               - Payment detail
  GET    /payments/:id/status        - Check payment status
  
Auth:
  POST   /auth/register              - Register
  POST   /auth/login                 - Login
  POST   /auth/logout                - Logout
  GET    /auth/me                    - Get current user
  PATCH  /auth/profile               - Update profile
```

### 2. Request/Response Format
Share TypeScript interfaces dengan backend developer:

```typescript
// API Request/Response Types
// File ini HARUS dishare dengan backend dev!

// Studios API
interface GetStudiosRequest {
  page?: number;
  limit?: number;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  capacity?: number;
  facilities?: string[];
  sortBy?: 'price' | 'rating' | 'name';
  sortOrder?: 'asc' | 'desc';
}

interface GetStudiosResponse {
  data: Studio[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Bookings API
interface CreateBookingRequest {
  studioId: string;
  date: string;          // ISO format: "2024-12-15"
  startTime: string;     // "14:00"
  endTime: string;       // "16:00"
  notes?: string;
}

interface CreateBookingResponse {
  success: boolean;
  data: Booking;
  message: string;
}

// Error Response (Standard)
interface ErrorResponse {
  success: false;
  error: {
    code: string;        // "VALIDATION_ERROR", "NOT_FOUND", etc
    message: string;
    details?: any;
  };
}
```

### 3. Authentication Flow
```typescript
// Headers yang harus dikirim ke backend
Authorization: Bearer <token>
Content-Type: application/json

// Token storage
- Simpan JWT token di localStorage atau httpOnly cookie
- Setiap request ke protected endpoint harus include token
- Handle token refresh jika ada
```

### 4. Error Codes Agreement
Pastikan backend developer pakai error codes yang consistent:

```typescript
// Error Codes yang backend HARUS implement
const ERROR_CODES = {
  // Auth errors
  UNAUTHORIZED: 'UNAUTHORIZED',              // 401
  FORBIDDEN: 'FORBIDDEN',                    // 403
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS', // 401
  TOKEN_EXPIRED: 'TOKEN_EXPIRED',            // 401
  
  // Validation errors
  VALIDATION_ERROR: 'VALIDATION_ERROR',      // 400
  INVALID_INPUT: 'INVALID_INPUT',            // 400
  
  // Resource errors
  NOT_FOUND: 'NOT_FOUND',                    // 404
  ALREADY_EXISTS: 'ALREADY_EXISTS',          // 409
  
  // Business logic errors
  STUDIO_NOT_AVAILABLE: 'STUDIO_NOT_AVAILABLE',  // 400
  BOOKING_CONFLICT: 'BOOKING_CONFLICT',          // 409
  PAYMENT_FAILED: 'PAYMENT_FAILED',              // 400
  
  // Server errors
  INTERNAL_ERROR: 'INTERNAL_ERROR',          // 500
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE' // 503
};
```

### 5. Pagination & Filtering Standards
```typescript
// Request
GET /studios?page=1&limit=10&sortBy=price&sortOrder=asc

// Response
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 45,
    "totalPages": 5
  }
}
```

### 6. Date/Time Format Standards
```typescript
// PENTING: Agree with backend
Date format: ISO 8601 (YYYY-MM-DD)
DateTime format: ISO 8601 with timezone (2024-12-15T14:30:00Z)
Time format: 24-hour (HH:mm) - "14:30"
Timezone: UTC or specify timezone
```

---

## DEVELOPMENT WORKFLOW (Frontend Only)

### Phase 1: Setup & Mock Data (Hari 1-2)
1. ✅ Setup Next.js + TypeScript project
2. ✅ Install & configure shadcn/ui
3. ✅ Setup folder structure
4. ✅ Create TypeScript interfaces
5. ✅ Create mock data & mock API functions
6. ✅ Test mock API dalam components

### Phase 2: Build UI Components (Hari 3-7)
1. ✅ Layout components (Header, Footer)
2. ✅ Shared components (Cards, Buttons, etc)
3. ✅ Studio components
4. ✅ Booking components
5. ✅ Payment components
6. ✅ **Test dengan mock data**

### Phase 3: Build Pages (Hari 8-12)
1. ✅ Homepage
2. ✅ Studios list & detail
3. ✅ Booking flow (multi-step)
4. ✅ Payment pages
5. ✅ Auth pages
6. ✅ Profile pages
7. ✅ **Semua menggunakan mock data dulu**

### Phase 4: State Management & Form Handling (Hari 13-15)
1. ✅ Setup Zustand stores
2. ✅ Implement form validation
3. ✅ Error handling & loading states
4. ✅ **Masih pakai mock data**

### Phase 5: Backend Integration (Hari 16-20)
**Tunggu backend ready!**
1. ✅ Replace mock API dengan real API calls
2. ✅ Test semua endpoints
3. ✅ Handle real errors dari backend
4. ✅ Fix integration issues
5. ✅ **Switch `NEXT_PUBLIC_USE_MOCK=false`**

### Phase 6: Payment Gateway Integration (Hari 21-23)
1. ✅ Integrate Midtrans/Xendit
2. ✅ Test payment flow
3. ✅ Handle payment callbacks

### Phase 7: Polish & Testing (Hari 24-28)
1. ✅ Responsive testing
2. ✅ Browser compatibility
3. ✅ Performance optimization
4. ✅ Accessibility audit
5. ✅ Bug fixes

### Phase 8: Deployment (Hari 29-30)
1. ✅ Environment variables setup
2. ✅ Build & deploy to staging
3. ✅ QA testing
4. ✅ Deploy to production

---

## TECH STACK YANG HARUS DIGUNAKAN

### Core Framework & Libraries
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (gunakan sebanyak mungkin components)
- **State Management**: Zustand atau React Context
- **Form Handling**: React Hook Form + Zod validation
- **HTTP Client**: Axios atau Fetch API dengan error handling
- **Date Handling**: date-fns atau day.js
- **Icons**: Lucide React (sudah terintegrasi dengan shadcn/ui)
- **Notifications**: Sonner (toast notifications)
- **Payment**: Midtrans atau Xendit (frontend integration)

### Struktur Folder
```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── register/
│   ├── (main)/
│   │   ├── page.tsx (homepage)
│   │   ├── studios/
│   │   │   ├── page.tsx (list studios)
│   │   │   └── [id]/
│   │   │       └── page.tsx (studio detail)
│   │   ├── booking/
│   │   │   ├── [studioId]/
│   │   │   │   └── page.tsx (booking form)
│   │   │   └── confirmation/
│   │   │       └── [bookingId]/
│   │   │           └── page.tsx
│   │   ├── payment/
│   │   │   ├── [bookingId]/
│   │   │   │   └── page.tsx
│   │   │   ├── success/
│   │   │   └── failed/
│   │   ├── profile/
│   │   │   ├── page.tsx
│   │   │   └── bookings/
│   │   └── about/
│   └── layout.tsx
├── components/
│   ├── ui/ (shadcn/ui components)
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Sidebar.tsx
│   ├── studios/
│   │   ├── StudioCard.tsx
│   │   ├── StudioGrid.tsx
│   │   ├── StudioDetail.tsx
│   │   ├── StudioFacilities.tsx
│   │   └── StudioGallery.tsx
│   ├── booking/
│   │   ├── BookingCalendar.tsx
│   │   ├── TimeSlotSelector.tsx
│   │   ├── BookingForm.tsx
│   │   ├── BookingSummary.tsx
│   │   └── BookingHistory.tsx
│   ├── payment/
│   │   ├── PaymentMethodSelector.tsx
│   │   ├── PaymentGateway.tsx
│   │   └── PaymentStatus.tsx
│   └── shared/
│       ├── LoadingSpinner.tsx
│       ├── ErrorBoundary.tsx
│       ├── ImageGallery.tsx
│       └── PriceDisplay.tsx
├── lib/
│   ├── api/
│   │   ├── studios.ts
│   │   ├── bookings.ts
│   │   ├── payments.ts
│   │   └── auth.ts
│   ├── utils/
│   │   ├── formatters.ts
│   │   ├── validators.ts
│   │   └── helpers.ts
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useBooking.ts
│   │   └── usePayment.ts
│   └── store/
│       ├── authStore.ts
│       └── bookingStore.ts
├── types/
│   ├── studio.ts
│   ├── booking.ts
│   ├── payment.ts
│   └── user.ts
└── config/
    ├── constants.ts
    └── api.ts
```

---

## DATA MODELS & TYPES

### 1. Studio Type
```typescript
interface Studio {
  id: string;
  name: string;
  description: string;
  images: string[];
  capacity: number;
  pricePerHour: number;
  facilities: Facility[];
  equipment: Equipment[];
  rating: number;
  reviewCount: number;
  location: {
    address: string;
    city: string;
    mapUrl?: string;
  };
  availability: {
    daysOpen: number[]; // 0-6 (Sunday-Saturday)
    openTime: string; // "09:00"
    closeTime: string; // "22:00"
  };
  rules: string[];
  isActive: boolean;
}

interface Facility {
  id: string;
  name: string;
  icon: string;
}

interface Equipment {
  id: string;
  name: string;
  quantity: number;
  description?: string;
}
```

### 2. Booking Type
```typescript
interface Booking {
  id: string;
  userId: string;
  studioId: string;
  studioName: string;
  date: string; // ISO format
  startTime: string; // "14:00"
  endTime: string; // "16:00"
  duration: number; // in hours
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentStatus: 'unpaid' | 'pending' | 'paid' | 'failed' | 'refunded';
  paymentId?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

interface CreateBookingRequest {
  studioId: string;
  date: string;
  startTime: string;
  endTime: string;
  notes?: string;
}
```

### 3. Payment Type
```typescript
interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  method: 'credit_card' | 'bank_transfer' | 'e_wallet' | 'qris';
  provider: string; // Midtrans, Xendit, etc
  status: 'pending' | 'success' | 'failed' | 'expired';
  paymentUrl?: string;
  transactionId?: string;
  paidAt?: string;
  expiredAt?: string;
}

interface CreatePaymentRequest {
  bookingId: string;
  method: string;
}
```

### 4. User Type
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  createdAt: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
```

### 5. Time Slot Type
```typescript
interface TimeSlot {
  time: string; // "09:00"
  available: boolean;
  reason?: string; // if not available
}

interface DayAvailability {
  date: string;
  isOpen: boolean;
  slots: TimeSlot[];
}
```

---

## FITUR-FITUR YANG HARUS DIBUAT

### A. HALAMAN UTAMA (Homepage)
**Path**: `/`

**Komponen yang dibutuhkan**:
1. **Hero Section**
   - Judul menarik dengan animasi
   - CTA button "Booking Sekarang"
   - Background image studio musik
   - Search bar untuk cari studio

2. **Featured Studios Section**
   - Grid 4 studio dengan Card component (shadcn/ui)
   - Setiap card menampilkan:
     * Image studio
     * Nama studio
     * Rating & reviews
     * Harga per jam
     * Fasilitas utama (3 items)
     * Button "Lihat Detail" & "Booking"

3. **Why Choose Us Section**
   - 4 keunggulan dengan icon
   - Gunakan Badge atau Card component

4. **How It Works Section**
   - Timeline 4 step booking process
   - Gunakan Steps component (custom atau dari shadcn)

5. **Testimonials Section**
   - Carousel reviews dari customer
   - Star rating display

6. **CTA Section**
   - Final call-to-action untuk booking
   - Background gradient

**Shadcn/ui components yang digunakan**:
- Card, Button, Badge, Avatar, Carousel

---

### B. HALAMAN LIST STUDIO
**Path**: `/studios`

**Fitur**:
1. **Filter & Sorting**
   - Filter by:
     * Harga (range slider)
     * Kapasitas
     * Fasilitas (checkbox)
     * Rating
   - Sort by: Harga, Rating, Populer
   - Reset filter button

2. **Studio Grid**
   - Responsive grid (1 col mobile, 2 col tablet, 3 col desktop)
   - Studio card dengan hover effect
   - Skeleton loading saat fetch data

3. **Pagination**
   - Pagination component di bottom
   - Showing "1-10 of 50 studios"

**Shadcn/ui components**:
- Sheet (untuk filter mobile), Slider, Checkbox, Select, Separator, Pagination, Skeleton

---

### C. HALAMAN DETAIL STUDIO
**Path**: `/studios/[id]`

**Sections**:
1. **Image Gallery**
   - Main image besar
   - Thumbnail images (4-6)
   - Lightbox untuk full view
   - Gunakan Dialog component

2. **Studio Info**
   - Nama studio (h1)
   - Location dengan icon
   - Rating & total reviews
   - Price per hour (highlighted)
   - Capacity

3. **Description**
   - Full description text
   - Collapsible jika panjang

4. **Facilities & Equipment**
   - Grid icon dengan label
   - Gunakan Badge atau Card

5. **Studio Rules**
   - List dengan icon check/info
   - Accordion untuk expand/collapse

6. **Availability Calendar**
   - Calendar untuk lihat ketersediaan
   - Color coding:
     * Hijau: Available
     * Merah: Fully booked
     * Abu: Past date
   - Hover untuk detail per slot

7. **Reviews Section**
   - List review dengan pagination
   - Rating star display
   - User avatar & name
   - Review date

8. **Sticky Booking Widget**
   - Fixed di sidebar atau bottom mobile
   - Quick select date & time
   - Show total price
   - "Booking Sekarang" button

**Shadcn/ui components**:
- Dialog, Carousel, Calendar, Badge, Accordion, Avatar, Card, Button, Tabs, ScrollArea

---

### D. HALAMAN BOOKING
**Path**: `/booking/[studioId]`

**Form Steps** (gunakan multi-step form):

**Step 1: Pilih Tanggal & Waktu**
- Calendar untuk pilih tanggal
- Disable tanggal yang tidak tersedia
- Disable past dates
- Minimum booking 1 hari ke depan

**Step 2: Pilih Time Slot**
- Grid waktu per jam (09:00, 10:00, 11:00, dst)
- Bisa pilih range waktu (drag atau multiple select)
- Minimum durasi 1 jam
- Show availability status per slot
- Display unavailable slots dengan disabled state
- Auto calculate total price

**Step 3: Informasi Booking**
- Form fields:
  * Nama (auto-fill dari user profile)
  * Email (auto-fill)
  * Phone (auto-fill)
  * Jumlah orang
  * Catatan khusus (textarea)
- Validation dengan Zod

**Step 4: Review & Confirm**
- Summary booking:
  * Studio name & image
  * Date & time
  * Duration
  * Price breakdown:
    - Base price
    - Service fee
    - Tax
    - Total
- Terms & conditions checkbox
- "Confirm & Continue to Payment" button

**Features**:
- Progress indicator (1/4, 2/4, 3/4, 4/4)
- Back button di setiap step
- Save draft booking ke local storage
- Real-time price calculation
- Validation setiap step
- Loading state saat submit

**Shadcn/ui components**:
- Calendar, Button, Input, Textarea, Checkbox, Label, Form, RadioGroup, Select, Separator, Progress, Card, Alert

---

### E. HALAMAN PAYMENT
**Path**: `/payment/[bookingId]`

**Sections**:

1. **Booking Summary (Sidebar)**
   - Studio name & image
   - Date & time
   - Duration
   - Price details
   - Total amount (highlighted)

2. **Payment Method Selection**
   - Radio group atau Card selection
   - Payment options:
     * Credit/Debit Card
     * Bank Transfer
     * E-Wallet (GoPay, OVO, Dana, LinkAja)
     * QRIS
   - Show icon untuk masing-masing method
   - Show fee jika ada

3. **Payment Form**
   - Tampil sesuai method yang dipilih
   - Credit Card form:
     * Card number (formatted)
     * Cardholder name
     * Expiry date (MM/YY)
     * CVV
   - Bank Transfer:
     * Bank selection
     * Show account number to transfer
   - E-Wallet/QRIS:
     * Generate payment URL/QR

4. **Security Badges**
   - SSL secure
   - Payment provider logos
   - Money-back guarantee badge

5. **Action Buttons**
   - "Bayar Sekarang" button (primary)
   - "Batalkan" button (ghost)
   - Loading state saat process

**Payment Flow**:
1. User pilih method
2. Klik bayar → POST ke backend create payment
3. Backend return payment URL/token
4. Frontend redirect ke payment gateway atau show QRIS
5. Setelah payment, redirect ke `/payment/success` atau `/payment/failed`
6. Polling payment status setiap 3 detik

**Shadcn/ui components**:
- Card, RadioGroup, Input, Button, Label, Separator, Alert, Badge, Skeleton

---

### F. HALAMAN PAYMENT SUCCESS/FAILED
**Path**: `/payment/success` & `/payment/failed`

**Success Page**:
- Success icon (check circle) dengan animasi
- "Pembayaran Berhasil!" heading
- Booking details summary
- Transaction ID
- Download invoice button
- "Lihat Detail Booking" button
- "Kembali ke Home" button
- Confetti animation (optional)

**Failed Page**:
- Error icon (X circle)
- "Pembayaran Gagal" heading
- Error message
- "Coba Lagi" button (back to payment)
- "Hubungi Support" link

**Shadcn/ui components**:
- Card, Button, Alert, Separator

---

### G. HALAMAN PROFILE
**Path**: `/profile`

**Tabs**:
1. **My Profile**
   - Avatar upload
   - Edit form:
     * Name
     * Email (readonly)
     * Phone
     * Bio
   - Change password button
   - Save button

2. **My Bookings**
   - Tabs: Upcoming, Past, Cancelled
   - List booking cards:
     * Studio image & name
     * Date & time
     * Status badge
     * Actions:
       - View detail
       - Cancel (if upcoming & not started)
       - Review (if completed)
       - Rebook
   - Empty state jika tidak ada booking

3. **Payment History**
   - Table payment history
   - Columns: Date, Booking ID, Amount, Method, Status
   - Download invoice button per row

4. **Settings**
   - Notification preferences (switch)
   - Language selection (select)
   - Timezone (select)
   - Delete account (button dengan confirmation dialog)

**Shadcn/ui components**:
- Tabs, Avatar, Input, Button, Table, Badge, Switch, Select, Dialog, AlertDialog, Separator, Card

---

### H. HALAMAN AUTH

**Login** (`/login`):
- Email input
- Password input (dengan show/hide toggle)
- Remember me checkbox
- Login button
- "Forgot password?" link
- "Belum punya akun? Daftar" link
- Social login buttons (Google, Facebook)

**Register** (`/register`):
- Name input
- Email input
- Phone input
- Password input (dengan strength indicator)
- Confirm password input
- Terms & conditions checkbox
- Register button
- "Sudah punya akun? Login" link

**Features**:
- Form validation dengan Zod
- Error handling & display
- Loading state
- Redirect setelah success login
- Protected routes middleware

**Shadcn/ui components**:
- Card, Input, Button, Label, Checkbox, Separator, Form

---

## KOMPONEN DETAIL YANG HARUS DIBUAT

### 1. BookingCalendar Component
```typescript
// Features:
- Highlight available dates
- Disable unavailable dates
- Disable past dates
- Show price per date jika berbeda
- Mark tanggal dengan promo
- Multi-language support
- Responsive design
- On date select callback
```

### 2. TimeSlotSelector Component
```typescript
// Features:
- Grid layout waktu
- Visual status (available/booked/disabled)
- Single or range selection mode
- Auto-calculate duration
- Show capacity info per slot
- Tooltip info on hover
- Smooth animations
```

### 3. StudioCard Component
```typescript
// Props:
- studio: Studio
- variant: 'default' | 'compact' | 'featured'
- showBookButton: boolean

// Features:
- Lazy load image
- Hover effects
- Rating stars
- Price display
- Facilities badges (max 3)
- Quick view button (open modal)
- Favorite/wishlist button
- Responsive layout
```

### 4. BookingSummary Component
```typescript
// Features:
- Collapsible sections
- Price breakdown animation
- Promo code input
- Apply promo button
- Real-time price update
- Print summary button
```

### 5. PaymentMethodSelector Component
```typescript
// Features:
- Grid/list layout responsive
- Radio selection visual feedback
- Payment method icons
- Fee information per method
- Recommended badge
- Smooth transitions
```

---

## STATE MANAGEMENT

### Zustand Store Example

```typescript
// bookingStore.ts
interface BookingState {
  currentBooking: {
    studioId: string | null;
    date: string | null;
    startTime: string | null;
    endTime: string | null;
    duration: number;
    totalPrice: number;
  };
  bookingHistory: Booking[];
  
  // Actions
  setBookingDate: (date: string) => void;
  setBookingTime: (start: string, end: string) => void;
  calculatePrice: () => void;
  clearBooking: () => void;
  fetchBookingHistory: () => Promise<void>;
}
```

```typescript
// authStore.ts
interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  
  // Actions
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  refreshToken: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
}
```

---

## API INTEGRATION (KONSUMSI API DARI BACKEND)

**PENTING**: Kamu HANYA **mengkonsumsi** API yang dibuat backend developer. Bukan membuat API!

### API Client Setup
```typescript
// lib/api/client.ts
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

// Create axios instance
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors globally
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Handle 401 - Redirect to login
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    
    // Handle 403 - Show unauthorized message
    if (error.response?.status === 403) {
      toast.error('You are not authorized to perform this action');
    }
    
    // Handle 404
    if (error.response?.status === 404) {
      toast.error('Resource not found');
    }
    
    // Handle 500
    if (error.response?.status === 500) {
      toast.error('Server error. Please try again later');
    }
    
    return Promise.reject(error);
  }
);
```

### API Service Functions (Yang mengkonsumsi backend endpoints)

**Studios API**:
```typescript
// lib/api/studios.ts
import { apiClient } from './client';
import type { Studio, GetStudiosResponse } from '@/types';

export const studiosApi = {
  // GET /studios - dengan query params untuk filter
  getAll: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    facilities?: string[];
  }): Promise<GetStudiosResponse> => {
    return await apiClient.get('/studios', { params });
  },
  
  // GET /studios/:id
  getById: async (id: string): Promise<Studio> => {
    return await apiClient.get(`/studios/${id}`);
  },
  
  // GET /studios/:id/availability?date=2024-12-15
  getAvailability: async (id: string, date: string): Promise<DayAvailability> => {
    return await apiClient.get(`/studios/${id}/availability`, {
      params: { date }
    });
  },
};
```

**Bookings API**:
```typescript
// lib/api/bookings.ts
export const bookingsApi = {
  // GET /bookings
  getMyBookings: async (): Promise<Booking[]> => {
    return await apiClient.get('/bookings');
  },
  
  // GET /bookings/:id
  getById: async (id: string): Promise<Booking> => {
    return await apiClient.get(`/bookings/${id}`);
  },
  
  // POST /bookings
  create: async (data: CreateBookingRequest): Promise<Booking> => {
    return await apiClient.post('/bookings', data);
  },
  
  // PATCH /bookings/:id
  update: async (id: string, data: Partial<Booking>): Promise<Booking> => {
    return await apiClient.patch(`/bookings/${id}`, data);
  },
  
  // DELETE /bookings/:id (Cancel)
  cancel: async (id: string): Promise<void> => {
    return await apiClient.delete(`/bookings/${id}`);
  },
};
```

**Payments API**:
```typescript
// lib/api/payments.ts
export const paymentsApi = {
  // POST /payments
  create: async (data: CreatePaymentRequest): Promise<Payment> => {
    return await apiClient.post('/payments', data);
  },
  
  // GET /payments/:id
  getById: async (id: string): Promise<Payment> => {
    return await apiClient.get(`/payments/${id}`);
  },
  
  // GET /payments/:id/status (untuk polling)
  checkStatus: async (id: string): Promise<{ status: string }> => {
    return await apiClient.get(`/payments/${id}/status`);
  },
};
```

**Auth API**:
```typescript
// lib/api/auth.ts
export const authApi = {
  // POST /auth/register
  register: async (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }): Promise<{ user: User; token: string }> => {
    return await apiClient.post('/auth/register', data);
  },
  
  // POST /auth/login
  login: async (email: string, password: string): Promise<{ user: User; token: string }> => {
    return await apiClient.post('/auth/login', { email, password });
  },
  
  // POST /auth/logout
  logout: async (): Promise<void> => {
    return await apiClient.post('/auth/logout');
  },
  
  // GET /auth/me
  getCurrentUser: async (): Promise<User> => {
    return await apiClient.get('/auth/me');
  },
  
  // PATCH /auth/profile
  updateProfile: async (data: Partial<User>): Promise<User> => {
    return await apiClient.patch('/auth/profile', data);
  },
};
```

### How to Use API in Components

```typescript
// Example: Fetch studios in a component
'use client';

import { useEffect, useState } from 'react';
import { studiosApi } from '@/lib/api/studios';
import { Studio } from '@/types';
import { toast } from 'sonner';

export default function StudiosPage() {
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetchStudios();
  }, []);
  
  const fetchStudios = async () => {
    try {
      setLoading(true);
      const response = await studiosApi.getAll();
      setStudios(response.data);
    } catch (error) {
      toast.error('Failed to load studios');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  
  if (loading) return <SkeletonLoader />;
  
  return (
    <div>
      {studios.map(studio => (
        <StudioCard key={studio.id} studio={studio} />
      ))}
    </div>
  );
}
```

### Error Handling Strategy (Frontend Side)
```typescript
// Utils untuk handle API errors
export const handleApiError = (error: any) => {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const errorCode = error.response?.data?.error?.code;
    const message = error.response?.data?.error?.message;
    
    switch (status) {
      case 400:
        if (errorCode === 'VALIDATION_ERROR') {
          // Show validation errors in form
          return error.response?.data?.error?.details;
        }
        toast.error(message || 'Invalid request');
        break;
        
      case 401:
        toast.error('Please login to continue');
        // Redirect handled by interceptor
        break;
        
      case 404:
        toast.error('Resource not found');
        break;
        
      case 409:
        if (errorCode === 'BOOKING_CONFLICT') {
          toast.error('Time slot already booked. Please choose another time.');
        } else {
          toast.error(message || 'Conflict error');
        }
        break;
        
      case 500:
        toast.error('Server error. Please try again later');
        break;
        
      default:
        toast.error('An error occurred');
    }
  } else {
    // Network error
    toast.error('Network error. Check your connection');
  }
};
```

---

## PAYMENT GATEWAY INTEGRATION

### Midtrans Integration (Snap)

**Frontend Flow**:
1. User submit payment form
2. Call backend API create payment
3. Backend return `snap_token`
4. Load Midtrans Snap script:
```typescript
const script = document.createElement('script');
script.src = 'https://app.midtrans.com/snap/snap.js';
script.setAttribute('data-client-key', MIDTRANS_CLIENT_KEY);
document.body.appendChild(script);
```
5. Open Snap popup:
```typescript
window.snap.pay(snapToken, {
  onSuccess: (result) => {
    // Redirect to success page
  },
  onPending: (result) => {
    // Polling payment status
  },
  onError: (result) => {
    // Show error message
  },
  onClose: () => {
    // Handle close
  }
});
```

### Alternative: Xendit Integration
- Similar flow dengan Midtrans
- Load Xendit SDK
- Create invoice
- Show payment page

---

## UI/UX REQUIREMENTS

### Design System
- **Primary Color**: Vibrant (contoh: #6366F1 indigo)
- **Secondary Color**: Complementary
- **Success**: Green (#22C55E)
- **Error**: Red (#EF4444)
- **Warning**: Yellow (#F59E0B)
- **Info**: Blue (#3B82F6)

### Typography
- **Headings**: Font bold, size hierarchy
- **Body**: Readable font (16px minimum)
- **Captions**: 14px for secondary info

### Spacing
- Consistent spacing scale (4px, 8px, 16px, 24px, 32px, 48px)
- Generous whitespace
- Card padding: 24px

### Responsive Breakpoints
```typescript
sm: 640px   // Mobile landscape
md: 768px   // Tablet
lg: 1024px  // Desktop
xl: 1280px  // Large desktop
2xl: 1536px // Extra large
```

### Animations
- **Page transitions**: Fade in/out
- **Button hover**: Scale 1.02, color change
- **Card hover**: Shadow elevation
- **Loading**: Skeleton screens
- **Success actions**: Confetti atau checkmark animation
- **Form errors**: Shake animation

### Accessibility (a11y)
- Semantic HTML
- ARIA labels
- Keyboard navigation support
- Focus indicators
- Alt text untuk images
- Contrast ratio WCAG AA minimum
- Screen reader friendly

### Loading States
- Skeleton screens untuk content loading
- Spinner untuk actions
- Progress bar untuk multi-step
- Disable buttons saat loading

### Empty States
- Friendly illustration
- Helpful message
- Clear CTA

### Error States
- Clear error message
- Suggestion untuk fix
- Contact support option

---

## VALIDATION RULES

### Booking Form Validation
```typescript
const bookingSchema = z.object({
  studioId: z.string().min(1, "Studio harus dipilih"),
  date: z.string().min(1, "Tanggal harus dipilih")
    .refine(date => new Date(date) > new Date(), "Tidak bisa booking tanggal lampau"),
  startTime: z.string().regex(/^\d{2}:\d{2}$/, "Format waktu tidak valid"),
  endTime: z.string().regex(/^\d{2}:\d{2}$/, "Format waktu tidak valid"),
  notes: z.string().max(500, "Catatan maksimal 500 karakter").optional(),
});

// Custom validation
.refine(data => {
  const start = parseTime(data.startTime);
  const end = parseTime(data.endTime);
  return end > start;
}, "Waktu selesai harus lebih dari waktu mulai")

.refine(data => {
  const duration = calculateDuration(data.startTime, data.endTime);
  return duration >= 1;
}, "Durasi minimal 1 jam");
```

### Register Form Validation
```typescript
const registerSchema = z.object({
  name: z.string().min(3, "Nama minimal 3 karakter"),
  email: z.string().email("Email tidak valid"),
  phone: z.string().regex(/^08\d{8,11}$/, "Nomor telepon tidak valid"),
  password: z.string()
    .min(8, "Password minimal 8 karakter")
    .regex(/[A-Z]/, "Password harus ada huruf besar")
    .regex(/[a-z]/, "Password harus ada huruf kecil")
    .regex(/[0-9]/, "Password harus ada angka"),
  confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
  message: "Password tidak sama",
  path: ["confirmPassword"]
});
```

---

## PERFORMANCE OPTIMIZATION

### Image Optimization
- Next.js Image component untuk auto optimization
- Lazy loading images
- WebP format dengan fallback
- Responsive images dengan srcset

### Code Splitting
- Dynamic imports untuk heavy components
- Route-based splitting (automatic dengan Next.js App Router)
- Lazy load shadcn/ui components yang jarang dipakai

### Data Fetching
- SWR atau React Query untuk caching
- Optimistic updates
- Prefetch data on hover (link, button)
- Pagination untuk large lists
- Infinite scroll untuk feed

### Bundle Size
- Tree shaking
- Remove unused dependencies
- Analyze bundle dengan `@next/bundle-analyzer`

### Caching Strategy
- Static Generation untuk pages yang jarang berubah
- ISR (Incremental Static Regeneration) untuk semi-static
- Client-side caching dengan local storage
- Service Worker untuk offline support (optional)

---

## SEO OPTIMIZATION

### Meta Tags
```typescript
// Setiap page harus punya:
export const metadata = {
  title: "Studio Name - Booking Studio Musik",
  description: "Booking studio musik berkualitas dengan harga terjangkau",
  openGraph: {
    title: "...",
    description: "...",
    images: ["..."],
  },
  twitter: {
    card: "summary_large_image",
    title: "...",
    description: "...",
  }
}
```

### Structured Data
- Schema.org markup untuk LocalBusiness
- Product schema untuk studios
- Review schema untuk reviews
- BreadcrumbList schema

### Performance
- Lighthouse score target: 90+
- Core Web Vitals optimization:
  * LCP < 2.5s
  * FID < 100ms
  * CLS < 0.1

---

## TESTING CHECKLIST (FRONTEND ONLY)

### UI/UX Testing
- [ ] Semua pages render dengan benar
- [ ] Responsive di mobile (320px - 480px)
- [ ] Responsive di tablet (768px - 1024px)
- [ ] Responsive di desktop (1280px+)
- [ ] Semua images load dengan lazy loading
- [ ] Loading states tampil dengan skeleton/spinner
- [ ] Hover effects bekerja di semua interactive elements
- [ ] Animations smooth (60fps)
- [ ] Transitions tidak jarring
- [ ] Dark mode (jika ada) bekerja dengan baik

### Form Validation Testing
- [ ] Semua required fields ter-validasi
- [ ] Error messages tampil dengan jelas
- [ ] Email validation bekerja
- [ ] Phone number validation bekerja
- [ ] Password strength indicator bekerja
- [ ] Confirm password match validation
- [ ] Form submit dengan data valid berhasil
- [ ] Form submit dengan data invalid di-block
- [ ] Validation errors clear setelah fix input

### Navigation Testing
- [ ] All links navigate ke page yang benar
- [ ] Browser back button bekerja
- [ ] Browser forward button bekerja
- [ ] Deep links bisa di-access langsung
- [ ] Protected routes redirect ke login jika belum auth
- [ ] After login, redirect ke intended page
- [ ] 404 page tampil untuk invalid routes

### Booking Flow Testing (Dengan Mock Data)
- [ ] Bisa pilih studio dari list
- [ ] Bisa lihat detail studio
- [ ] Calendar tampil dengan benar
- [ ] Bisa pilih date yang available
- [ ] Date yang unavailable ter-disable
- [ ] Past dates ter-disable
- [ ] Time slots tampil dengan benar
- [ ] Bisa pilih time slot
- [ ] Multiple time slot selection bekerja
- [ ] Price auto-calculate sesuai durasi
- [ ] Bisa navigate multi-step form
- [ ] Back button di form bekerja
- [ ] Data persist saat back/forward
- [ ] Booking summary tampil dengan benar
- [ ] Confirm booking trigger API call

### Payment Flow Testing (Dengan Mock)
- [ ] Payment methods tampil semua
- [ ] Bisa pilih payment method
- [ ] Payment form sesuai method tampil
- [ ] Card number input auto-format
- [ ] CVV input ter-mask
- [ ] Submit payment trigger API call
- [ ] Redirect ke payment gateway (mock)
- [ ] Success page tampil dengan benar
- [ ] Failed page tampil dengan benar

### State Management Testing
- [ ] User auth state persist setelah refresh
- [ ] Booking draft tersimpan di localStorage
- [ ] Cart/booking state ter-clear setelah complete
- [ ] Logout clear semua user state
- [ ] Multiple tabs sync state (jika pakai broadcast)

### Error Handling Testing
- [ ] Network error tampil toast/message
- [ ] 401 error redirect ke login
- [ ] 404 error tampil not found page
- [ ] 500 error tampil error message
- [ ] Retry button bekerja setelah error
- [ ] Form validation errors tampil
- [ ] API error messages tampil dengan jelas

### Accessibility Testing
- [ ] Tab navigation bekerja
- [ ] Focus indicators visible
- [ ] Skip to content link ada
- [ ] ARIA labels ada di interactive elements
- [ ] Images punya alt text
- [ ] Color contrast ratio memenuhi WCAG AA
- [ ] Screen reader friendly (test dengan screen reader)

### Browser Compatibility
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

### Performance Testing
- [ ] Lighthouse score > 90 (performance)
- [ ] First Contentful Paint < 1.5s
- [ ] Largest Contentful Paint < 2.5s
- [ ] Time to Interactive < 3.5s
- [ ] No layout shifts (CLS < 0.1)
- [ ] Images optimized
- [ ] No memory leaks
- [ ] Bundle size reasonable

### Edge Cases Testing
- [ ] Empty states tampil dengan benar (no bookings, no studios)
- [ ] Long text handling (truncate atau wrap)
- [ ] Very long names tidak break layout
- [ ] Simultaneous clicks tidak duplicate actions
- [ ] Slow network simulation works
- [ ] Offline behavior graceful
- [ ] Multiple rapid form submits di-prevent
- [ ] Session timeout handling
- [ ] Token expiry handling

---

## ENVIRONMENT VARIABLES

```env
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-xxx
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=xxx

# Optional
NEXT_PUBLIC_SENTRY_DSN=xxx
NEXT_PUBLIC_ANALYTICS_ID=xxx
```

---

## DOCUMENTATION REQUIREMENTS

### README.md
- Project overview
- Tech stack
- Folder structure
- Setup instructions
- Environment variables
- Development commands
- Deployment steps

### Component Documentation
- Setiap komponen punya JSDoc comment
- Props types & descriptions
- Usage examples
- Storybook (optional tapi recommended)

### API Documentation
- API endpoints list
- Request/response examples
- Error codes
- Authentication flow

---

## DEPLOYMENT CHECKLIST

### Pre-deployment
- [ ] All features tested
- [ ] No console errors
- [ ] No TypeScript errors
- [ ] Lighthouse audit passed
- [ ] SEO meta tags completed
- [ ] Analytics integrated
- [ ] Error tracking setup (Sentry)
- [ ] Environment variables configured

### Production Build
```bash
npm run build
npm run start
```

### Deployment Platforms
- **Vercel** (Recommended untuk Next.js)
- **Netlify**
- **AWS Amplify**
- **DigitalOcean App Platform**

### Post-deployment
- [ ] Test di production environment
- [ ] Monitor error logs
- [ ] Check analytics
- [ ] Test payment gateway production mode
- [ ] Setup custom domain
- [ ] SSL certificate configured

---

## ADDITIONAL FEATURES (NICE TO HAVE)

### Real-time Features (Optional)
- WebSocket untuk live availability updates
- Real-time notification untuk booking confirmation
- Chat dengan admin/support

### Advanced Features
- Multi-language support (i18n)
- Dark mode toggle
- Progressive Web App (PWA)
- Push notifications
- Email notifications
- SMS notifications
- Promo code system
- Loyalty points/rewards
- Referral program
- Studio comparison feature
- Saved favorite studios
- Share booking details via WhatsApp/social media

### Analytics & Tracking
- Google Analytics 4
- Facebook Pixel
- Event tracking:
  * Page views
  * Studio views
  * Booking started
  * Booking completed
  * Payment success/failed
  * User registration

### Admin Features (If needed later)
- Dashboard analytics
- Booking management
- Studio management
- User management
- Payment monitoring
- Reports generation

---

## SHADCN/UI COMPONENTS CHECKLIST

Pastikan install dan gunakan components berikut:

**Layout**
- [x] Card
- [x] Separator
- [x] Sheet (for mobile menus)

**Form Elements**
- [x] Button
- [x] Input
- [x] Textarea
- [x] Checkbox
- [x] RadioGroup
- [x] Select
- [x] Switch
- [x] Label
- [x] Form (with react-hook-form)
- [x] Slider

**Data Display**
- [x] Table
- [x] Badge
- [x] Avatar
- [x] Progress
- [x] Skeleton
- [x] Tabs
- [x] Accordion
- [x] Calendar

**Feedback**
- [x] Alert
- [x] AlertDialog
- [x] Dialog
- [x] Toast (Sonner)
- [x] Popover
- [x] Tooltip

**Navigation**
- [x] Pagination
- [x] Breadcrumb
- [x] DropdownMenu
- [x] Command (for search)

**Other**
- [x] ScrollArea
- [x] AspectRatio
- [x] Carousel

---

## DELIVERABLES / OUTPUT YANG HARUS DIHASILKAN

Sebagai frontend developer, kamu harus deliver:

### 1. Source Code
```
✅ Complete Next.js project dengan struktur folder yang rapi
✅ Semua components dengan TypeScript
✅ shadcn/ui components ter-install dan ter-konfigurasi
✅ Mock data lengkap untuk development
✅ API integration ready (bisa switch mock/real)
✅ Form validation dengan Zod
✅ State management dengan Zustand
✅ Responsive design (mobile-first)
```

### 2. Documentation untuk Backend Developer
**File: `API_REQUIREMENTS.md`**
```markdown
# API Requirements from Frontend

## Endpoints Needed
[List semua endpoints yang kamu butuhkan]

## Request/Response Format
[TypeScript interfaces yang backend harus implement]

## Error Codes
[Error codes yang frontend expect]

## Authentication
[How frontend will send auth token]

## Date/Time Format
[Format yang kamu expect dari backend]
```

### 3. Environment Variables Template
**File: `.env.example`**
```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_USE_MOCK=true

# Payment Gateway
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=
NEXT_PUBLIC_MIDTRANS_ENVIRONMENT=sandbox

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Studio Music Booking
```

### 4. README.md
```markdown
# Studio Music Booking - Frontend

## Tech Stack
- Next.js 14+
- TypeScript
- shadcn/ui
- Tailwind CSS
- Zustand
- React Hook Form + Zod

## Getting Started
[Setup instructions]

## Development with Mock Data
[How to run with mock API]

## Integration with Backend
[How to switch to real API]

## Folder Structure
[Explain folder structure]

## Available Scripts
[npm commands]
```

### 5. Component Storybook (Optional tapi bagus)
- Storybook untuk showcase components
- Berguna untuk backend dev lihat UI yang sudah jadi
- Memudahkan testing UI tanpa full app

### 6. Deployment Files
```
✅ Vercel configuration
✅ Docker file (optional)
✅ CI/CD pipeline (optional)
```

---

## KOORDINASI DENGAN BACKEND DEVELOPER

### Meeting Pertama - Kick-off
**Bahas:**
1. API endpoints yang dibutuhkan (share API_REQUIREMENTS.md)
2. Data structure agreement (share TypeScript interfaces)
3. Authentication flow
4. Error handling strategy
5. Timeline development:
   - Kapan backend bisa deliver endpoints?
   - Kapan bisa mulai integration testing?

### Weekly Sync
**Bahas:**
1. Progress masing-masing
2. Blockers atau issues
3. Changes in requirements
4. Integration planning

### Testing Phase
**Kolaborasi:**
1. Test API endpoints dengan Postman/Thunder Client bersama
2. Debug issues bersama
3. Fix frontend/backend bugs
4. Performance testing

### Tools untuk Kolaborasi
- **Postman/Thunder Client**: Share API collections
- **Swagger/OpenAPI**: Backend bisa provide API docs
- **GitHub**: Code reviews, issues tracking
- **Slack/Discord**: Quick communication
- **Figma**: UI/UX reference

---

## TIPS SUKSES UNTUK FRONTEND DEVELOPER

### 1. Mulai dengan Mock Data
✅ Jangan tunggu backend selesai
✅ Build UI lengkap dengan mock data dulu
✅ Bisa test user experience tanpa backend
✅ Show progress ke client lebih cepat

### 2. Component-First Approach
✅ Build reusable components dulu
✅ Test components dengan Storybook
✅ Baru gabungkan jadi pages

### 3. Mobile-First Design
✅ Design untuk mobile dulu
✅ Baru scale up ke desktop
✅ Lebih mudah daripada kebalikannya

### 4. Git Best Practices
```bash
# Feature branches
git checkout -b feature/booking-form
git checkout -b feature/payment-integration
git checkout -b fix/responsive-navbar

# Meaningful commits
git commit -m "feat: add studio card component"
git commit -m "fix: mobile menu not closing"
git commit -m "style: improve booking form layout"
```

### 5. Performance dari Awal
✅ Use Next.js Image component
✅ Lazy load components
✅ Code splitting
✅ Optimize bundle size
✅ Monitor Lighthouse scores

### 6. TypeScript Strict Mode
```typescript
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}
```
Catch errors sebelum runtime!

### 7. Error Handling Everywhere
```typescript
// Always try-catch API calls
try {
  const data = await api.getStudios();
  setStudios(data);
} catch (error) {
  handleApiError(error);
  setError('Failed to load studios');
} finally {
  setLoading(false);
}
```

### 8. Loading States
✅ Skeleton screens untuk content
✅ Spinners untuk actions
✅ Disable buttons saat loading
✅ Progress bars untuk multi-step

### 9. User Feedback
✅ Toast notifications untuk success/error
✅ Form validation errors
✅ Empty states dengan clear CTA
✅ Confirmation dialogs untuk destructive actions

### 10. Keep it Simple
✅ Jangan over-engineer
✅ Use shadcn/ui sebanyak mungkin
✅ DRY (Don't Repeat Yourself)
✅ KISS (Keep It Simple, Stupid)

---

## TIMELINE REALISTIS (Frontend Only)

### Minggu 1: Setup & Foundation
- **Day 1-2**: Setup project, install dependencies, mock data
- **Day 3-4**: Layout components (Header, Footer, Navigation)
- **Day 5-7**: Shared components (Cards, Buttons, Forms)

### Minggu 2: Core Features - Studios
- **Day 8-9**: Homepage dengan hero dan featured studios
- **Day 10-11**: Studios list dengan filter & sort
- **Day 12-14**: Studio detail page lengkap

### Minggu 3: Booking Flow
- **Day 15-16**: Booking calendar & time selector
- **Day 17-18**: Multi-step booking form
- **Day 19-21**: Booking summary & confirmation

### Minggu 4: Auth & Profile
- **Day 22-23**: Login & Register pages
- **Day 24-25**: Profile page & booking history
- **Day 26-28**: Polish, testing, bug fixes

### Minggu 5: Payment & Integration
- **Day 29-30**: Payment integration (frontend part)
- **Day 31-32**: **Backend Ready - Start Integration**
- **Day 33-35**: Test & fix integration issues

### Minggu 6: Polish & Deploy
- **Day 36-37**: Final testing semua flows
- **Day 38-39**: Performance optimization
- **Day 40-42**: Deployment & monitoring

**Total: 6 minggu (42 hari) untuk frontend complete**

---

## CHECKLIST SEBELUM SERAHKAN KE CLIENT

### Code Quality
- [ ] No TypeScript errors
- [ ] No console.errors di production
- [ ] ESLint passed
- [ ] Prettier formatted
- [ ] No commented code
- [ ] No unused imports/variables
- [ ] Meaningful variable/function names

### Functionality
- [ ] All features working dengan mock data
- [ ] All features working dengan real API
- [ ] Error handling working
- [ ] Loading states implemented
- [ ] Form validations working
- [ ] Navigation working
- [ ] Auth flow complete

### UI/UX
- [ ] Responsive all screen sizes
- [ ] Consistent design system
- [ ] Smooth animations
- [ ] Clear user feedback
- [ ] Empty states implemented
- [ ] Error states implemented
- [ ] Loading states implemented

### Performance
- [ ] Lighthouse score > 90
- [ ] Images optimized
- [ ] Bundle size optimized
- [ ] No memory leaks
- [ ] Fast page load

### Security
- [ ] No sensitive data in code
- [ ] Environment variables used
- [ ] XSS prevention
- [ ] Input sanitization
- [ ] HTTPS in production

### Documentation
- [ ] README.md complete
- [ ] API_REQUIREMENTS.md shared
- [ ] .env.example provided
- [ ] Comments di complex logic
- [ ] Component props documented

### Deployment
- [ ] Environment variables configured
- [ ] Domain setup
- [ ] SSL certificate
- [ ] Error tracking (Sentry)
- [ ] Analytics integrated
- [ ] Production build tested

---

## FINAL NOTES

### Yang Kamu Kerjakan (Frontend Only)
✅ **UI/UX Design Implementation**
✅ **All React/Next.js Components**
✅ **Responsive Design**
✅ **Form Handling & Validation**
✅ **State Management**
✅ **API Integration (Konsumsi)**
✅ **Payment Gateway Frontend**
✅ **Routing & Navigation**
✅ **Error Handling (Frontend)**
✅ **Loading States**
✅ **Mock Data untuk Development**

### Yang BUKAN Kamu Kerjakan (Backend Dev's Job)
❌ Database design & setup
❌ API endpoints implementation
❌ Server-side logic
❌ Authentication backend
❌ Payment gateway backend
❌ Email/SMS sending
❌ Cron jobs
❌ Server deployment
❌ Database migrations

### Success Criteria
✅ Semua UI sesuai design/mockup
✅ Responsive di semua device
✅ Smooth user experience
✅ Fast page load (<3s)
✅ No bugs di production
✅ Easy untuk backend integrate
✅ Clean, maintainable code
✅ Well documented

### Harus Ingat
1. **Frontend ≠ Design**: Kamu implement design, bukan bikin design dari 0 (kecuali client mau)
2. **Communication is Key**: Always sync dengan backend dev
3. **Test Early, Test Often**: Jangan tunggu semua selesai baru test
4. **User Experience First**: Fokus ke UX, bukan cuma pretty UI
5. **Performance Matters**: Fast = Good UX
6. **Mobile First**: Majority users pakai mobile
7. **Accessibility**: Make it usable untuk semua orang
8. **Security**: Basic security di frontend tetap penting

Dengan prompt ini, kamu sekarang punya complete blueprint untuk fokus 100% ke **FRONTEND DEVELOPMENT ONLY** tanpa overlap dengan backend! 🚀

Good luck dengan project-nya! 💪

---

## QUICK REFERENCE

### Shadcn/ui Components yang Paling Sering Dipakai
```bash
# Install shadcn/ui components (satu per satu)
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
npx shadcn-ui@latest add form
npx shadcn-ui@latest add calendar
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add select
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add sheet
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add alert
npx shadcn-ui@latest add skeleton
```

### Essential NPM Packages
```bash
npm install zustand                    # State management
npm install axios                      # HTTP client
npm install react-hook-form            # Form handling
npm install zod                        # Validation
npm install @hookform/resolvers        # RHF + Zod integration
npm install date-fns                   # Date utilities
npm install sonner                     # Toast notifications
npm install lucide-react              # Icons (sudah included di shadcn)
```

### Environment Variables Template
```env
# Development
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_USE_MOCK=true
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-xxx
NEXT_PUBLIC_MIDTRANS_ENVIRONMENT=sandbox

# Production (jangan commit!)
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_USE_MOCK=false
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=your-production-key
NEXT_PUBLIC_MIDTRANS_ENVIRONMENT=production
```

### Common Commands
```bash
# Development
npm run dev

# Build
npm run build

# Start production
npm run start

# Lint
npm run lint

# Type check
npx tsc --noEmit
```

### File yang Harus Dibuat Pertama
1. `src/types/` - All TypeScript interfaces
2. `src/lib/mock/` - Mock data
3. `src/components/ui/` - shadcn/ui components (auto-generated)
4. `src/components/layout/` - Header, Footer
5. `src/components/shared/` - Reusable components
6. `src/lib/api/client.ts` - API client setup
7. `src/lib/store/` - Zustand stores

### Must-Have Pages (Priority Order)
1. `/` - Homepage
2. `/studios` - Studios list
3. `/studios/[id]` - Studio detail
4. `/booking/[studioId]` - Booking form
5. `/payment/[bookingId]` - Payment
6. `/login` & `/register` - Auth
7. `/profile` - User profile
8. `/payment/success` & `/payment/failed` - Payment result

### Folder untuk Share dengan Backend Dev
```
docs/
├── API_REQUIREMENTS.md      # Endpoints & interfaces yang kamu butuhkan
├── ERROR_CODES.md           # Error codes yang frontend expect
└── AUTH_FLOW.md             # How frontend handle authentication
```

Semoga sukses! 🎉

---

## CONTOH KODE IMPLEMENTASI

### 1. Studio Card Component
```typescript
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface StudioCardProps {
  studio: Studio;
}

export function StudioCard({ studio }: StudioCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative aspect-video">
        <Image
          src={studio.images[0]}
          alt={studio.name}
          fill
          className="object-cover"
        />
      </div>
      <CardHeader>
        <CardTitle>{studio.name}</CardTitle>
        <CardDescription className="flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          {studio.location.city}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 mb-3">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="font-semibold">{studio.rating}</span>
          <span className="text-sm text-muted-foreground">
            ({studio.reviewCount} reviews)
          </span>
        </div>
        
        <div className="flex gap-2 mb-3 flex-wrap">
          {studio.facilities.slice(0, 3).map((facility) => (
            <Badge key={facility.id} variant="secondary">
              {facility.name}
            </Badge>
          ))}
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm text-muted-foreground">Mulai dari</span>
            <p className="text-2xl font-bold">
              Rp {studio.pricePerHour.toLocaleString()}
              <span className="text-sm font-normal">/jam</span>
            </p>
          </div>
          <div className="flex items-center gap-1 text-sm">
            <Users className="w-4 h-4" />
            <span>{studio.capacity} orang</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="gap-2">
        <Button variant="outline" className="flex-1" asChild>
          <Link href={`/studios/${studio.id}`}>
            Lihat Detail
          </Link>
        </Button>
        <Button className="flex-1" asChild>
          <Link href={`/booking/${studio.id}`}>
            Booking
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
```

### 2. Time Slot Selector Component
```typescript
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface TimeSlot {
  time: string;
  available: boolean;
}

interface TimeSlotSelectorProps {
  slots: TimeSlot[];
  selectedSlots: string[];
  onSelect: (time: string) => void;
}

export function TimeSlotSelector({ 
  slots, 
  selectedSlots, 
  onSelect 
}: TimeSlotSelectorProps) {
  return (
    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
      {slots.map((slot) => {
        const isSelected = selectedSlots.includes(slot.time);
        
        return (
          <Button
            key={slot.time}
            variant={isSelected ? "default" : "outline"}
            disabled={!slot.available}
            onClick={() => onSelect(slot.time)}
            className={cn(
              "h-12",
              !slot.available && "opacity-50 cursor-not-allowed"
            )}
          >
            {slot.time}
          </Button>
        );
      })}
    </div>
  );
}
```

### 3. Booking Store (Zustand)
```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface BookingState {
  studioId: string | null;
  date: string | null;
  startTime: string | null;
  endTime: string | null;
  duration: number;
  pricePerHour: number;
  totalPrice: number;
  
  setStudio: (id: string, price: number) => void;
  setDate: (date: string) => void;
  setTime: (start: string, end: string) => void;
  calculateTotal: () => void;
  clearBooking: () => void;
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      studioId: null,
      date: null,
      startTime: null,
      endTime: null,
      duration: 0,
      pricePerHour: 0,
      totalPrice: 0,
      
      setStudio: (id, price) => {
        set({ studioId: id, pricePerHour: price });
      },
      
      setDate: (date) => {
        set({ date });
      },
      
      setTime: (start, end) => {
        set({ startTime: start, endTime: end });
        get().calculateTotal();
      },
      
      calculateTotal: () => {
        const { startTime, endTime, pricePerHour } = get();
        if (!startTime || !endTime) return;
        
        const start = parseInt(startTime.split(':')[0]);
        const end = parseInt(endTime.split(':')[0]);
        const duration = end - start;
        const total = duration * pricePerHour;
        
        set({ duration, totalPrice: total });
      },
      
      clearBooking: () => {
        set({
          studioId: null,
          date: null,
          startTime: null,
          endTime: null,
          duration: 0,
          totalPrice: 0,
        });
      },
    }),
    {
      name: 'booking-storage',
    }
  )
);
```

---

## KESIMPULAN

Dengan prompt ini, kamu sekarang memiliki blueprint lengkap untuk membuat frontend booking system studio musik yang professional. 

**Key Points**:
- ✅ Next.js 14+ dengan App Router
- ✅ TypeScript untuk type safety
- ✅ shadcn/ui untuk UI components
- ✅ Multi-step booking flow
- ✅ Payment gateway integration
- ✅ Responsive & accessible
- ✅ Performance optimized
- ✅ SEO friendly

Mulai dengan setup project, install dependencies, dan build components satu per satu sesuai priority order. Good luck! 🚀