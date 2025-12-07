import { Booking } from '@/types';

export const mockBookings: Booking[] = [
  {
    id: "booking-001",
    userId: "user-1",
    studioId: "studio-1",
    studioName: "Studio A - Premium",
    date: "2024-12-20",
    startTime: "14:00",
    endTime: "16:00",
    duration: 2,
    totalPrice: 300000,
    status: "confirmed",
    paymentStatus: "paid",
    paymentId: "pay-001",
    notes: "Untuk recording album band",
    createdAt: "2024-12-01T10:30:00Z",
    updatedAt: "2024-12-01T10:35:00Z"
  },
  {
    id: "booking-002",
    userId: "user-1",
    studioId: "studio-3",
    studioName: "Studio C - Band Practice",
    date: "2024-12-18",
    startTime: "19:00",
    endTime: "22:00",
    duration: 3,
    totalPrice: 300000,
    status: "completed",
    paymentStatus: "paid",
    paymentId: "pay-002",
    notes: "Latihan rutin band",
    createdAt: "2024-11-25T14:20:00Z",
    updatedAt: "2024-12-18T22:05:00Z"
  },
  {
    id: "booking-003",
    userId: "user-1",
    studioId: "studio-4",
    studioName: "Studio D - Podcast & Content",
    date: "2024-12-25",
    startTime: "10:00",
    endTime: "12:00",
    duration: 2,
    totalPrice: 240000,
    status: "pending",
    paymentStatus: "unpaid",
    notes: "Recording podcast episode 5",
    createdAt: "2024-12-05T09:15:00Z",
    updatedAt: "2024-12-05T09:15:00Z"
  }
];
