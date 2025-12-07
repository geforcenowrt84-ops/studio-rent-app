import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { bookingsApi } from '@/lib/api';
import { Booking } from '@/types';

interface BookingState {
  currentBooking: {
    studioId: string | null;
    studioName: string | null;
    date: string | null;
    startTime: string | null;
    endTime: string | null;
    duration: number;
    pricePerHour: number;
    totalPrice: number;
    notes?: string;
  };
  bookingHistory: Booking[];
  isLoading: boolean;
  
  setStudio: (id: string, name: string, price: number) => void;
  setDate: (date: string) => void;
  setTime: (start: string, end: string) => void;
  setNotes: (notes: string) => void;
  calculateTotal: () => void;
  clearBooking: () => void;
  fetchBookingHistory: () => Promise<void>;
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      currentBooking: {
        studioId: null,
        studioName: null,
        date: null,
        startTime: null,
        endTime: null,
        duration: 0,
        pricePerHour: 0,
        totalPrice: 0,
        notes: undefined,
      },
      bookingHistory: [],
      isLoading: false,
      
      setStudio: (id, name, price) => {
        set((state) => ({
          currentBooking: {
            ...state.currentBooking,
            studioId: id,
            studioName: name,
            pricePerHour: price,
          },
        }));
      },
      
      setDate: (date) => {
        set((state) => ({
          currentBooking: {
            ...state.currentBooking,
            date,
          },
        }));
      },
      
      setTime: (start, end) => {
        set((state) => ({
          currentBooking: {
            ...state.currentBooking,
            startTime: start,
            endTime: end,
          },
        }));
        get().calculateTotal();
      },
      
      setNotes: (notes) => {
        set((state) => ({
          currentBooking: {
            ...state.currentBooking,
            notes,
          },
        }));
      },
      
      calculateTotal: () => {
        const { startTime, endTime, pricePerHour } = get().currentBooking;
        if (!startTime || !endTime) return;
        
        const start = parseInt(startTime.split(':')[0]);
        const end = parseInt(endTime.split(':')[0]);
        const duration = end - start;
        const total = duration * pricePerHour;
        
        set((state) => ({
          currentBooking: {
            ...state.currentBooking,
            duration,
            totalPrice: total,
          },
        }));
      },
      
      clearBooking: () => {
        set({
          currentBooking: {
            studioId: null,
            studioName: null,
            date: null,
            startTime: null,
            endTime: null,
            duration: 0,
            pricePerHour: 0,
            totalPrice: 0,
            notes: undefined,
          },
        });
      },
      
      fetchBookingHistory: async () => {
        try {
          set({ isLoading: true });
          const bookings = await bookingsApi.getAll();
          set({ bookingHistory: bookings, isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          console.error('Failed to fetch booking history:', error);
        }
      },
    }),
    {
      name: 'booking-storage',
    }
  )
);
