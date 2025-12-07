export interface Booking {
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

export interface CreateBookingRequest {
  studioId: string;
  date: string;
  startTime: string;
  endTime: string;
  notes?: string;
}

export interface CreateBookingResponse {
  success: boolean;
  data: Booking;
  message: string;
}
