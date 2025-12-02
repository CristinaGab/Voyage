import { Category, Property } from './types';

export const CATEGORIES = [
  { name: Category.Icons, icon: "Star" },
  { name: Category.Beachfront, icon: "Waves" },
  { name: Category.AmazingPools, icon: "Droplets" },
  { name: Category.Cabins, icon: "Tent" },
  { name: Category.Omg, icon: "Zap" },
  { name: Category.Camping, icon: "Trees" },
  { name: Category.TinyHomes, icon: "Home" },
  { name: Category.Lakefront, icon: "Fish" },
  { name: Category.Arctic, icon: "Snowflake" },
];

export const MOCK_PROPERTIES: Property[] = [
  // FRANCE
  {
    id: 'fr-1',
    title: "Eiffel Tower View Apartment",
    location: "Paris, France",
    distance: "7th Arrondissement",
    dates: "Nov 12 - 17",
    price: 350,
    rating: 4.98,
    images: [
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop", 
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop"
    ],
    category: Category.Icons,
    isGuestFavorite: true,
    amenities: ["Eiffel Tower View", "Haussmann Architecture", "Wine Cellar", "Concierge"]
  },
  {
    id: 'fr-2',
    title: "Château de Provence",
    location: "Gordes, France",
    distance: "Luberon Valley",
    dates: "Jun 10 - 17",
    price: 850,
    rating: 5.0,
    images: [
      "https://images.unsplash.com/photo-1595867865324-b146e27cb9e2?q=80&w=2070&auto=format&fit=crop", 
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop"
    ],
    category: Category.AmazingPools,
    amenities: ["Infinity Pool", "Lavender Fields", "Chef's Kitchen", "Tennis Court"]
  },
   {
    id: 'fr-3',
    title: "Alpine Chalet Mont-Blanc",
    location: "Chamonix, France",
    distance: "French Alps",
    dates: "Jan 5 - 12",
    price: 520,
    rating: 4.92,
    images: [
      "https://images.unsplash.com/photo-1517309230475-6736d91a7631?q=80&w=1978&auto=format&fit=crop", 
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop"
    ],
    category: Category.Arctic,
    isReserved: true,
    amenities: ["Ski-in/Ski-out", "Sauna", "Fireplace", "Mountain View"]
  },

  // UK
  {
    id: 'uk-1',
    title: "Historic Cotswolds Stone Cottage",
    location: "Bibury, UK",
    distance: "Gloucestershire",
    dates: "Sep 20 - 25",
    price: 220,
    rating: 4.89,
    images: [
      "https://images.unsplash.com/photo-1480074568708-e7b720bb9f92?q=80&w=2070&auto=format&fit=crop", 
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070&auto=format&fit=crop"
    ],
    category: Category.Cabins,
    isGuestFavorite: true,
    amenities: ["Garden", "Open Fire", "Village Views", "Pub Nearby"]
  },
  {
    id: 'uk-2',
    title: "Modern Shoreditch Loft",
    location: "London, UK",
    distance: "East London",
    dates: "Oct 5 - 10",
    price: 290,
    rating: 4.85,
    images: [
      "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?q=80&w=2070&auto=format&fit=crop", 
      "https://images.unsplash.com/photo-1522770179533-24471fcdba45?q=80&w=2070&auto=format&fit=crop"
    ],
    category: Category.Icons,
    isReserved: true,
    amenities: ["Rooftop Terrace", "Espresso Machine", "Workspace", "Art Gallery"]
  },
  {
    id: 'uk-3',
    title: "Lochside Highland Estate",
    location: "Fort William, Scotland",
    distance: "Highlands",
    dates: "Aug 15 - 22",
    price: 450,
    rating: 4.95,
    images: [
      "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=2070&auto=format&fit=crop", 
      "https://images.unsplash.com/photo-1455587734955-081b22074882?q=80&w=1920&auto=format&fit=crop"
    ],
    category: Category.Lakefront,
    amenities: ["Private Pier", "Fishing", "Whisky Tasting Room", "Hot Tub"]
  },

  // ROMANIA
  {
    id: 'ro-1',
    title: "Dracula's Retreat: Transylvanian Manor",
    location: "Bran, Romania",
    distance: "Near Bran Castle",
    dates: "Oct 28 - Nov 2",
    price: 180,
    rating: 4.96,
    images: [
      "https://images.unsplash.com/photo-1628625692344-0c58a36c934c?q=80&w=2073&auto=format&fit=crop", 
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop"
    ],
    category: Category.Omg,
    amenities: ["Castle Views", "Gothic Decor", "Secret Passage", "Wine Cellar"]
  },
  {
    id: 'ro-2',
    title: "Bucharest Old Town Penthouse",
    location: "Bucharest, Romania",
    distance: "City Center",
    dates: "Dec 1 - 5",
    price: 110,
    rating: 4.82,
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop", 
      "https://images.unsplash.com/photo-1620332372374-f108c5cb60cc?q=80&w=2070&auto=format&fit=crop"
    ],
    category: Category.Icons,
    amenities: ["Panoramic View", "Smart Home", "Walk to Clubs", "Jacuzzi"]
  },
  {
    id: 'ro-3',
    title: "Carpathian Wild Glamping",
    location: "Nucșoara, Romania",
    distance: "Fagaras Mountains",
    dates: "Jul 20 - 25",
    price: 140,
    rating: 4.99,
    images: [
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=2070&auto=format&fit=crop", 
      "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?q=80&w=2070&auto=format&fit=crop"
    ],
    category: Category.Camping,
    amenities: ["Stargazing Dome", "Outdoor Firepit", "Hiking Guide", "Eco-friendly"]
  },
  {
    id: 'ro-4',
    title: "Traditional Clay Cottage",
    location: "Sibiu, Romania",
    distance: "Transylvania",
    dates: "May 10 - 15",
    price: 95,
    rating: 4.91,
    images: [
      "https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?q=80&w=2069&auto=format&fit=crop", 
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=2070&auto=format&fit=crop"
    ],
    category: Category.TinyHomes,
    amenities: ["Organic Garden", "Pottery Workshop", "Homemade Breakfast", "Quiet Area"]
  },

  // USA
  {
    id: 'us-1',
    title: "Malibu Oceanfront Mansion",
    location: "Malibu, USA",
    distance: "California Coast",
    dates: "Aug 1 - 7",
    price: 1200,
    rating: 4.97,
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1613425669932-79b749e3cd42?q=80&w=2070&auto=format&fit=crop"
    ],
    category: Category.Beachfront,
    amenities: ["Private Beach Access", "Home Theater", "Infinity Pool", "Gated Security"]
  },
  {
    id: 'us-2',
    title: "Manhattan Penthouse",
    location: "New York, USA",
    distance: "SoHo",
    dates: "Sep 12 - 19",
    price: 950,
    rating: 4.88,
    images: [
      "https://images.unsplash.com/photo-1502005229766-939cb9342514?q=80&w=2073&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop"
    ],
    category: Category.Icons,
    isReserved: true,
    amenities: ["Skyline Views", "Doorman", "Gym", "Subway Access"]
  },

  // JAPAN
  {
    id: 'jp-1',
    title: "Traditional Kyoto Ryokan",
    location: "Kyoto, Japan",
    distance: "Gion District",
    dates: "Mar 20 - 25",
    price: 420,
    rating: 4.99,
    images: [
      "https://images.unsplash.com/photo-1624253321171-1be53e12f5f4?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop"
    ],
    category: Category.Icons,
    amenities: ["Onsen", "Kaiseki Dinner", "Zen Garden", "Tea Ceremony"]
  },
  {
    id: 'jp-2',
    title: "Mount Fuji View Pod",
    location: "Fujikawaguchiko, Japan",
    distance: "Lake Kawaguchi",
    dates: "Nov 5 - 10",
    price: 180,
    rating: 4.85,
    images: [
      "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1528360983277-13d9b152c611?q=80&w=2070&auto=format&fit=crop"
    ],
    category: Category.TinyHomes,
    amenities: ["Fuji View", "Bicycle Rental", "Minimalist Design", "WiFi"]
  },

  // INDONESIA
  {
    id: 'id-1',
    title: "Bamboo Eco-Villa",
    location: "Ubud, Bali, Indonesia",
    distance: "Rice Terraces",
    dates: "Available now",
    price: 250,
    rating: 4.94,
    images: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2038&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=2074&auto=format&fit=crop"
    ],
    category: Category.Omg,
    amenities: ["River View", "Open Air Bath", "Yoga Shala", "Private Chef"]
  },
  {
    id: 'id-2',
    title: "Cliffside Ocean Retreat",
    location: "Uluwatu, Bali, Indonesia",
    distance: "Surf Coast",
    dates: "Jan 10 - 20",
    price: 380,
    rating: 4.91,
    images: [
      "https://images.unsplash.com/photo-1576354302919-96748cb8299e?q=80&w=1299&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520483602335-3b2885f53730?q=80&w=2070&auto=format&fit=crop"
    ],
    category: Category.Beachfront,
    isReserved: true,
    amenities: ["Sunset Views", "Infinity Pool", "Scooter Rental", "Beach Access"]
  },

  // SWITZERLAND
  {
    id: 'ch-1',
    title: "Zermatt Glass Igloo",
    location: "Zermatt, Switzerland",
    distance: "Matterhorn Base",
    dates: "Feb 1 - 5",
    price: 600,
    rating: 5.0,
    images: [
      "https://images.unsplash.com/photo-1518098268026-4e1491a43371?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551524164-687a55dd1126?q=80&w=2025&auto=format&fit=crop"
    ],
    category: Category.Arctic,
    amenities: ["360 Views", "Heated Floors", "Fondue Service", "Stargazing"]
  },

  // BRAZIL
  {
    id: 'br-1',
    title: "Amazon Rainforest Treehouse",
    location: "Manaus, Brazil",
    distance: "Deep Jungle",
    dates: "Jul 15 - 22",
    price: 190,
    rating: 4.80,
    images: [
      "https://images.unsplash.com/photo-1596401057633-565652ca65a0?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518182170546-07661df9be14?q=80&w=2070&auto=format&fit=crop"
    ],
    category: Category.Camping,
    amenities: ["Wildlife Guide", "Canoe", "Hammocks", "Local Cuisine"]
  }
];