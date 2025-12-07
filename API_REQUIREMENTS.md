# API Requirements for Backend Development

This document outlines the API endpoints and specifications required by the frontend application.

## Base URL

```
Production: https://api.yourdomain.com/api/v1
Development: http://localhost:3001/api
```

## Authentication

All protected endpoints require JWT authentication via Bearer token:

```
Authorization: Bearer <jwt_token>
```

## Common Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": { ... }  // Optional validation errors
  }
}
```

## Error Codes

Frontend expects these standardized error codes:

```typescript
- UNAUTHORIZED (401)
- FORBIDDEN (403)
- INVALID_CREDENTIALS (401)
- TOKEN_EXPIRED (401)
- VALIDATION_ERROR (400)
- INVALID_INPUT (400)
- NOT_FOUND (404)
- ALREADY_EXISTS (409)
- STUDIO_NOT_AVAILABLE (400)
- BOOKING_CONFLICT (409)
- PAYMENT_FAILED (400)
- INTERNAL_ERROR (500)
- SERVICE_UNAVAILABLE (503)
```

## Date/Time Format Standards

- **Date**: ISO 8601 format (`YYYY-MM-DD`) - Example: `2024-12-15`
- **Time**: 24-hour format (`HH:mm`) - Example: `14:30`
- **DateTime**: ISO 8601 with timezone (`YYYY-MM-DDTHH:mm:ssZ`) - Example: `2024-12-15T14:30:00Z`
- **Timezone**: UTC (convert from local time)

## API Endpoints

### 1. Studios

#### GET /studios
Get list of studios with filtering and pagination.

**Query Parameters:**
```typescript
{
  page?: number;           // Default: 1
  limit?: number;          // Default: 10
  search?: string;         // Search in name, description, city
  minPrice?: number;       // Minimum price per hour
  maxPrice?: number;       // Maximum price per hour
  capacity?: number;       // Minimum capacity
  facilities?: string[];   // Filter by facility IDs
  sortBy?: 'price' | 'rating' | 'name';  // Default: 'name'
  sortOrder?: 'asc' | 'desc';            // Default: 'asc'
}
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "studio-1",
      "name": "Studio A - Premium",
      "description": "...",
      "images": ["url1", "url2"],
      "capacity": 10,
      "pricePerHour": 150000,
      "facilities": [
        { "id": "f1", "name": "AC", "icon": "wind" }
      ],
      "equipment": [
        { "id": "e1", "name": "Drum Set", "quantity": 1, "description": "..." }
      ],
      "rating": 4.8,
      "reviewCount": 127,
      "location": {
        "address": "Jl. Sudirman No. 123",
        "city": "Jakarta Selatan",
        "mapUrl": "https://goo.gl/maps/xxx"
      },
      "availability": {
        "daysOpen": [1, 2, 3, 4, 5, 6],
        "openTime": "09:00",
        "closeTime": "22:00"
      },
      "rules": ["Rule 1", "Rule 2"],
      "isActive": true
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 45,
    "totalPages": 5
  }
}
```

#### GET /studios/:id
Get studio details by ID.

**Response:** Single studio object (same structure as above)

#### GET /studios/:id/availability
Check studio availability for a specific date.

**Query Parameters:**
```typescript
{
  date: string;  // Required, format: YYYY-MM-DD
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "date": "2024-12-15",
    "isOpen": true,
    "slots": [
      {
        "time": "09:00",
        "available": true
      },
      {
        "time": "10:00",
        "available": false,
        "reason": "Already booked"
      }
    ]
  }
}
```

### 2. Bookings

#### GET /bookings
Get current user's bookings (requires authentication).

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "booking-001",
      "userId": "user-1",
      "studioId": "studio-1",
      "studioName": "Studio A - Premium",
      "date": "2024-12-20",
      "startTime": "14:00",
      "endTime": "16:00",
      "duration": 2,
      "totalPrice": 300000,
      "status": "confirmed",
      "paymentStatus": "paid",
      "paymentId": "pay-001",
      "notes": "...",
      "createdAt": "2024-12-01T10:30:00Z",
      "updatedAt": "2024-12-01T10:35:00Z"
    }
  ]
}
```

**Status Values:**
- `pending`: Awaiting payment
- `confirmed`: Payment successful, booking confirmed
- `cancelled`: Booking cancelled
- `completed`: Session completed

**Payment Status Values:**
- `unpaid`: Not yet paid
- `pending`: Payment processing
- `paid`: Payment successful
- `failed`: Payment failed
- `refunded`: Payment refunded

#### GET /bookings/:id
Get booking details by ID (requires authentication).

**Response:** Single booking object

#### POST /bookings
Create a new booking (requires authentication).

**Request Body:**
```json
{
  "studioId": "studio-1",
  "date": "2024-12-20",
  "startTime": "14:00",
  "endTime": "16:00",
  "notes": "Recording session for album"
}
```

**Response:** Created booking object

**Validations:**
- Date must be in the future
- Time slot must be available
- Start time must be before end time
- Duration must meet studio's minimum booking requirement

#### PATCH /bookings/:id
Update booking (requires authentication, owner only).

**Request Body:**
```json
{
  "notes": "Updated notes"
}
```

**Response:** Updated booking object

#### DELETE /bookings/:id
Cancel booking (requires authentication, owner only).

**Response:**
```json
{
  "success": true,
  "message": "Booking cancelled successfully"
}
```

**Business Rules:**
- Can only cancel bookings with status `pending` or `confirmed`
- Cannot cancel past bookings
- Refund logic should be handled on backend

### 3. Payments

#### POST /payments
Create a payment for a booking (requires authentication).

**Request Body:**
```json
{
  "bookingId": "booking-001",
  "method": "credit_card"
}
```

**Payment Methods:**
- `credit_card`
- `bank_transfer`
- `e_wallet`
- `qris`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "pay-001",
    "bookingId": "booking-001",
    "amount": 300000,
    "method": "credit_card",
    "provider": "Midtrans",
    "status": "pending",
    "paymentUrl": "https://payment-gateway.com/pay/xxx",
    "transactionId": "TRX-123456",
    "expiredAt": "2024-12-16T14:30:00Z"
  }
}
```

#### GET /payments/:id
Get payment details (requires authentication).

**Response:** Payment object with full details

#### GET /payments/:id/status
Check payment status (for polling).

**Response:**
```json
{
  "success": true,
  "data": {
    "status": "success",
    "paidAt": "2024-12-15T14:35:00Z"
  }
}
```

### 4. Authentication

#### POST /auth/register
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "081234567890",
  "password": "SecurePass123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user-1",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "081234567890",
      "avatar": null,
      "createdAt": "2024-12-15T14:30:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Validations:**
- Email must be valid and unique
- Password must be at least 8 characters
- Phone must be valid Indonesian format (08xxxxxxxxxx)

#### POST /auth/login
Login user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Response:** Same as register response

#### POST /auth/logout
Logout user (requires authentication).

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

#### GET /auth/me
Get current user profile (requires authentication).

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "user-1",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "081234567890",
    "avatar": "https://...",
    "createdAt": "2024-12-15T14:30:00Z"
  }
}
```

#### PATCH /auth/profile
Update user profile (requires authentication).

**Request Body:**
```json
{
  "name": "John Updated",
  "phone": "081234567890",
  "avatar": "https://..."
}
```

**Response:** Updated user object

## Pagination Standard

All list endpoints should support pagination:

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10, max: 100)

**Response includes:**
```json
{
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 45,
    "totalPages": 5
  }
}
```

## CORS Configuration

Please configure CORS to allow:
- **Frontend URLs**: 
  - Development: `http://localhost:3000`
  - Production: `https://yourdomain.com`
- **Methods**: GET, POST, PATCH, DELETE, OPTIONS
- **Headers**: Content-Type, Authorization

## Rate Limiting

Recommended rate limits:
- Authenticated endpoints: 1000 requests/hour per user
- Public endpoints: 100 requests/hour per IP
- Auth endpoints: 10 requests/minute per IP

## Testing

### Test User Credentials
For testing during integration:
```
Email: test@example.com
Password: password123
```

### Postman Collection
Please provide a Postman collection or OpenAPI/Swagger documentation for all endpoints.

## Questions/Clarifications

For any questions about the API requirements, please contact the frontend team.

---

**Last Updated**: December 2024
**Frontend Version**: 1.0.0
**API Version Required**: v1
