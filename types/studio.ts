export interface Facility {
  id: string;
  name: string;
  icon: string;
}

export interface Equipment {
  id: string;
  name: string;
  quantity: number;
  description?: string;
}

export interface Studio {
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

export interface TimeSlot {
  time: string; // "09:00"
  available: boolean;
  reason?: string; // if not available
}

export interface DayAvailability {
  date: string;
  isOpen: boolean;
  slots: TimeSlot[];
}

export interface GetStudiosRequest {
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

export interface GetStudiosResponse {
  data: Studio[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
