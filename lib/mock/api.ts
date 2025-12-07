import { mockStudios } from './studios';
import { mockBookings } from './bookings';
import { mockUser } from './users';
import { 
  Studio, 
  GetStudiosRequest, 
  GetStudiosResponse, 
  DayAvailability, 
  TimeSlot,
  Booking,
  CreateBookingRequest,
  Payment,
  CreatePaymentRequest,
  User,
  LoginResponse
} from '@/types';

const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

const generateTimeSlots = (date: string, studioId: string): TimeSlot[] => {
  const studio = mockStudios.find(s => s.id === studioId);
  if (!studio) return [];

  const slots: TimeSlot[] = [];
  const openHour = parseInt(studio.availability.openTime.split(':')[0]);
  const closeHour = parseInt(studio.availability.closeTime.split(':')[0]);

  for (let hour = openHour; hour < closeHour; hour++) {
    const time = `${hour.toString().padStart(2, '0')}:00`;
    const isBooked = Math.random() > 0.7;
    slots.push({
      time,
      available: !isBooked,
      reason: isBooked ? 'Already booked' : undefined
    });
  }

  return slots;
};

export const mockApi = {
  studios: {
    getAll: async (params?: GetStudiosRequest): Promise<GetStudiosResponse> => {
      await delay();
      let filtered = [...mockStudios];

      if (params?.search) {
        const search = params.search.toLowerCase();
        filtered = filtered.filter(s => 
          s.name.toLowerCase().includes(search) ||
          s.description.toLowerCase().includes(search) ||
          s.location.city.toLowerCase().includes(search)
        );
      }

      if (params?.minPrice) {
        filtered = filtered.filter(s => s.pricePerHour >= params.minPrice!);
      }

      if (params?.maxPrice) {
        filtered = filtered.filter(s => s.pricePerHour <= params.maxPrice!);
      }

      if (params?.capacity) {
        filtered = filtered.filter(s => s.capacity >= params.capacity!);
      }

      if (params?.sortBy === 'price') {
        filtered.sort((a, b) => 
          params.sortOrder === 'desc' 
            ? b.pricePerHour - a.pricePerHour 
            : a.pricePerHour - b.pricePerHour
        );
      } else if (params?.sortBy === 'rating') {
        filtered.sort((a, b) => 
          params.sortOrder === 'desc' 
            ? b.rating - a.rating 
            : a.rating - b.rating
        );
      }

      const page = params?.page || 1;
      const limit = params?.limit || 10;
      const start = (page - 1) * limit;
      const end = start + limit;

      return {
        data: filtered.slice(start, end),
        pagination: {
          page,
          limit,
          total: filtered.length,
          totalPages: Math.ceil(filtered.length / limit)
        }
      };
    },

    getById: async (id: string): Promise<Studio> => {
      await delay();
      const studio = mockStudios.find(s => s.id === id);
      if (!studio) throw new Error('Studio not found');
      return studio;
    },

    getAvailability: async (id: string, date: string): Promise<DayAvailability> => {
      await delay();
      const studio = mockStudios.find(s => s.id === id);
      if (!studio) throw new Error('Studio not found');

      const dayOfWeek = new Date(date).getDay();
      const isOpen = studio.availability.daysOpen.includes(dayOfWeek);

      return {
        date,
        isOpen,
        slots: isOpen ? generateTimeSlots(date, id) : []
      };
    }
  },

  bookings: {
    getAll: async (): Promise<Booking[]> => {
      await delay();
      return mockBookings;
    },

    getById: async (id: string): Promise<Booking> => {
      await delay();
      const booking = mockBookings.find(b => b.id === id);
      if (!booking) throw new Error('Booking not found');
      return booking;
    },

    create: async (data: CreateBookingRequest): Promise<Booking> => {
      await delay();
      const studio = mockStudios.find(s => s.id === data.studioId);
      if (!studio) throw new Error('Studio not found');

      const startHour = parseInt(data.startTime.split(':')[0]);
      const endHour = parseInt(data.endTime.split(':')[0]);
      const duration = endHour - startHour;
      const totalPrice = duration * studio.pricePerHour;

      const newBooking: Booking = {
        id: `booking-${Date.now()}`,
        userId: mockUser.id,
        studioId: data.studioId,
        studioName: studio.name,
        date: data.date,
        startTime: data.startTime,
        endTime: data.endTime,
        duration,
        totalPrice,
        status: 'pending',
        paymentStatus: 'unpaid',
        notes: data.notes,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      return newBooking;
    },

    cancel: async (id: string): Promise<void> => {
      await delay();
      console.log(`Booking ${id} cancelled`);
    }
  },

  payments: {
    create: async (data: CreatePaymentRequest): Promise<Payment> => {
      await delay();
      const booking = mockBookings.find(b => b.id === data.bookingId);
      if (!booking) throw new Error('Booking not found');

      return {
        id: `pay-${Date.now()}`,
        bookingId: data.bookingId,
        amount: booking.totalPrice,
        method: data.method as any,
        provider: 'Midtrans',
        status: 'pending',
        paymentUrl: 'https://payment-gateway.example.com/mock',
        transactionId: `TRX-${Date.now()}`,
        expiredAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
      };
    },

    getById: async (id: string): Promise<Payment> => {
      await delay();
      return {
        id,
        bookingId: 'booking-001',
        amount: 300000,
        method: 'credit_card',
        provider: 'Midtrans',
        status: 'success',
        transactionId: `TRX-${id}`,
        paidAt: new Date().toISOString()
      };
    },

    checkStatus: async (id: string): Promise<{ status: string }> => {
      await delay(300);
      return { status: 'success' };
    }
  },

  auth: {
    login: async (email: string, password: string): Promise<LoginResponse> => {
      await delay();
      if (email === 'user@example.com' && password === 'password') {
        return {
          user: mockUser,
          token: 'mock-jwt-token-12345'
        };
      }
      throw new Error('Invalid credentials');
    },

    register: async (data: any): Promise<LoginResponse> => {
      await delay();
      return {
        user: {
          ...mockUser,
          name: data.name,
          email: data.email,
          phone: data.phone
        },
        token: 'mock-jwt-token-new-user'
      };
    },

    getCurrentUser: async (): Promise<User> => {
      await delay();
      return mockUser;
    },

    logout: async (): Promise<void> => {
      await delay();
      console.log('Logged out');
    }
  }
};
