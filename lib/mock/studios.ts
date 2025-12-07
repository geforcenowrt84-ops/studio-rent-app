import { Studio } from '@/types';

export const mockStudios: Studio[] = [
  {
    id: "studio-1",
    name: "Studio A - Premium",
    description: "Studio musik premium dengan peralatan lengkap dan akustik terbaik. Cocok untuk recording profesional, podcast, dan band practice. Dilengkapi dengan soundproofing terbaik dan equipment dari brand ternama.",
    images: [
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800",
      "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=800",
      "https://images.unsplash.com/photo-1519508234439-4f23643125c1?w=800",
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800"
    ],
    capacity: 10,
    pricePerHour: 150000,
    facilities: [
      { id: "f1", name: "AC", icon: "wind" },
      { id: "f2", name: "WiFi", icon: "wifi" },
      { id: "f3", name: "Soundproof", icon: "volume-x" },
      { id: "f4", name: "Parking", icon: "car" },
      { id: "f5", name: "Coffee", icon: "coffee" },
      { id: "f6", name: "Toilet", icon: "door-open" }
    ],
    equipment: [
      { id: "e1", name: "Drum Set", quantity: 1, description: "Pearl Export Series" },
      { id: "e2", name: "Guitar Amplifier", quantity: 2, description: "Marshall 100W" },
      { id: "e3", name: "Bass Amplifier", quantity: 1, description: "Ampeg SVT" },
      { id: "e4", name: "Microphone", quantity: 5, description: "Shure SM58" },
      { id: "e5", name: "Audio Interface", quantity: 1, description: "Focusrite Scarlett 18i20" },
      { id: "e6", name: "Monitor Speakers", quantity: 2, description: "Yamaha HS8" }
    ],
    rating: 4.8,
    reviewCount: 127,
    location: {
      address: "Jl. Sudirman No. 123",
      city: "Jakarta Selatan",
      mapUrl: "https://goo.gl/maps/example1"
    },
    availability: {
      daysOpen: [1, 2, 3, 4, 5, 6],
      openTime: "09:00",
      closeTime: "22:00"
    },
    rules: [
      "Dilarang merokok di dalam studio",
      "Wajib melepas sepatu",
      "Bertanggung jawab atas kerusakan peralatan",
      "Booking minimal 2 jam",
      "Datang 10 menit sebelum jadwal"
    ],
    isActive: true
  },
  {
    id: "studio-2",
    name: "Studio B - Recording Pro",
    description: "Studio recording profesional dengan engineer berpengalaman. Ideal untuk project album, single, dan konten musik berkualitas tinggi. Dilengkapi dengan mixing dan mastering service.",
    images: [
      "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=800",
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800",
      "https://images.unsplash.com/photo-1519508234439-4f23643125c1?w=800"
    ],
    capacity: 6,
    pricePerHour: 200000,
    facilities: [
      { id: "f1", name: "AC", icon: "wind" },
      { id: "f2", name: "WiFi", icon: "wifi" },
      { id: "f3", name: "Soundproof", icon: "volume-x" },
      { id: "f4", name: "Engineer", icon: "user" }
    ],
    equipment: [
      { id: "e1", name: "Condenser Mic", quantity: 3, description: "Neumann U87" },
      { id: "e2", name: "Dynamic Mic", quantity: 4, description: "Shure SM57" },
      { id: "e3", name: "Audio Interface", quantity: 1, description: "Universal Audio Apollo" },
      { id: "e4", name: "Studio Monitors", quantity: 2, description: "Genelec 8040B" },
      { id: "e5", name: "Headphones", quantity: 4, description: "Audio-Technica M50x" }
    ],
    rating: 4.9,
    reviewCount: 89,
    location: {
      address: "Jl. Gatot Subroto No. 45",
      city: "Jakarta Pusat",
      mapUrl: "https://goo.gl/maps/example2"
    },
    availability: {
      daysOpen: [1, 2, 3, 4, 5, 6, 0],
      openTime: "10:00",
      closeTime: "23:00"
    },
    rules: [
      "Dilarang merokok",
      "Booking minimal 3 jam",
      "Include engineer",
      "Deposit 50% untuk booking"
    ],
    isActive: true
  },
  {
    id: "studio-3",
    name: "Studio C - Band Practice",
    description: "Studio practice yang nyaman dan terjangkau untuk latihan band. Cocok untuk latihan rutin, jamming session, dan persiapan show. Equipment lengkap dan maintenance rutin.",
    images: [
      "https://images.unsplash.com/photo-1519508234439-4f23643125c1?w=800",
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800",
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800"
    ],
    capacity: 8,
    pricePerHour: 100000,
    facilities: [
      { id: "f1", name: "AC", icon: "wind" },
      { id: "f2", name: "WiFi", icon: "wifi" },
      { id: "f3", name: "Soundproof", icon: "volume-x" },
      { id: "f4", name: "Parking", icon: "car" },
      { id: "f5", name: "Minimarket", icon: "shopping-bag" }
    ],
    equipment: [
      { id: "e1", name: "Drum Set", quantity: 1, description: "Mapex Tornado" },
      { id: "e2", name: "Guitar Amp", quantity: 2, description: "Laney LX120RT" },
      { id: "e3", name: "Bass Amp", quantity: 1, description: "Hartke HD75" },
      { id: "e4", name: "Vocal Mic", quantity: 3, description: "Shure SM58" },
      { id: "e5", name: "Mixer", quantity: 1, description: "Yamaha MG12XU" },
      { id: "e6", name: "Keyboard", quantity: 1, description: "Yamaha PSR-E363" }
    ],
    rating: 4.6,
    reviewCount: 203,
    location: {
      address: "Jl. Thamrin No. 78",
      city: "Jakarta Pusat",
      mapUrl: "https://goo.gl/maps/example3"
    },
    availability: {
      daysOpen: [1, 2, 3, 4, 5, 6, 0],
      openTime: "08:00",
      closeTime: "24:00"
    },
    rules: [
      "Booking minimal 1 jam",
      "Maksimal overtime 1 jam",
      "Dilarang membawa makanan berat",
      "Wajib booking H-1 untuk weekend"
    ],
    isActive: true
  },
  {
    id: "studio-4",
    name: "Studio D - Podcast & Content",
    description: "Studio khusus untuk podcast, voice over, dan konten digital. Setup profesional dengan soundproofing optimal dan video recording capability. Cocok untuk YouTuber dan podcaster.",
    images: [
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800",
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800",
      "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800"
    ],
    capacity: 4,
    pricePerHour: 120000,
    facilities: [
      { id: "f1", name: "AC", icon: "wind" },
      { id: "f2", name: "WiFi", icon: "wifi" },
      { id: "f3", name: "Soundproof", icon: "volume-x" },
      { id: "f4", name: "Green Screen", icon: "video" },
      { id: "f5", name: "Lighting", icon: "lightbulb" }
    ],
    equipment: [
      { id: "e1", name: "Podcast Mic", quantity: 4, description: "Rode PodMic" },
      { id: "e2", name: "Audio Interface", quantity: 1, description: "Focusrite Scarlett 4i4" },
      { id: "e3", name: "Camera", quantity: 2, description: "Sony A6400" },
      { id: "e4", name: "Lighting Kit", quantity: 1, description: "Godox SL60W" },
      { id: "e5", name: "Teleprompter", quantity: 1, description: "Padcaster Parrot" }
    ],
    rating: 4.7,
    reviewCount: 156,
    location: {
      address: "Jl. Kuningan Raya No. 92",
      city: "Jakarta Selatan",
      mapUrl: "https://goo.gl/maps/example4"
    },
    availability: {
      daysOpen: [1, 2, 3, 4, 5, 6],
      openTime: "09:00",
      closeTime: "21:00"
    },
    rules: [
      "Booking minimal 2 jam",
      "Include video editing untuk paket 4 jam+",
      "Dilarang merokok",
      "Maksimal 4 orang"
    ],
    isActive: true
  }
];
