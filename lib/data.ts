import { Wrench, FlaskConical, Leaf, Shirt, FileText, Monitor, Building2, Fuel } from 'lucide-react'

export const wasteCategories = [
  {
    id: 'metal',
    name: 'Metal',
    icon: Wrench,
    color: '#71797E',
    houseName: 'Ferrous Forge',
    subcategories: ['Ferrous', 'Non-Ferrous', 'Scrap Steel', 'Copper Wire', 'Aluminium Cans'],
  },
  {
    id: 'chemical',
    name: 'Chemical',
    icon: FlaskConical,
    color: '#9B59B6',
    houseName: 'Potion Residues',
    subcategories: ['Solvents', 'Acids', 'Alkalis', 'Paints', 'Lubricants', 'Adhesives'],
  },
  {
    id: 'organic',
    name: 'Organic',
    icon: Leaf,
    color: '#27AE60',
    houseName: 'Herbology Compost',
    subcategories: ['Food Waste', 'Agricultural Residue', 'Garden Waste', 'Biogas Feedstock'],
  },
  {
    id: 'textile',
    name: 'Textile',
    icon: Shirt,
    color: '#E74C3C',
    houseName: 'Robe Remnants',
    subcategories: ['Cotton Scraps', 'Synthetic Fabric', 'Denim Off-cuts', 'Yarn Waste'],
  },
  {
    id: 'paper',
    name: 'Paper',
    icon: FileText,
    color: '#F39C12',
    houseName: 'Parchment Pieces',
    subcategories: ['Cardboard', 'Newspaper', 'Office Paper', 'Kraft Paper', 'Tissue Waste'],
  },
  {
    id: 'ewaste',
    name: 'E-Waste',
    icon: Monitor,
    color: '#3498DB',
    houseName: 'Muggle Artifacts',
    subcategories: ['Circuit Boards', 'Batteries', 'Cables', 'Screens/Displays', 'Peripherals'],
  },
  {
    id: 'construction',
    name: 'Construction',
    icon: Building2,
    color: '#95A5A6',
    houseName: 'Castle Rubble',
    subcategories: ['Concrete Rubble', 'Bricks', 'Wood Offcuts', 'Tiles', 'Glass Panels'],
  },
  {
    id: 'fuel',
    name: 'Industrial Fuel',
    icon: Fuel,
    color: '#2C3E50',
    houseName: 'Dragon Fire Stock',
    subcategories: ['Used Oil', 'Biomass', 'Coal Fines', 'Diesel Residue', 'Pyrolysis Oil'],
  },
]

export const frequencyOptions = [
  { value: 'one-time', label: 'One-time' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'ongoing', label: 'Ongoing' },
]

export const unitOptions = [
  { value: 'kg', label: 'Kilograms (kg)' },
  { value: 'tonnes', label: 'Tonnes' },
  { value: 'litres', label: 'Litres' },
  { value: 'units', label: 'Units' },
]

export type Listing = {
  id: string
  title: string
  categoryId: string
  subcategory: string
  quantity: number
  unit: string
  frequency: string
  location: string
  pincode: string
  description: string
  price: number
  images: string[]
  pickupAvailable: boolean
  deliveryAvailable: boolean
  sellerId: string
  sellerName: string
  sellerRating: number
  createdAt: Date
}

export type Message = {
  id: string
  senderId: string
  content: string
  timestamp: Date
  type: 'text' | 'offer' | 'counter' | 'deal' | 'logistics'
  offerAmount?: number
}

export type Conversation = {
  id: string
  listingId: string
  listing: Listing
  buyerId: string
  buyerName: string
  sellerId: string
  sellerName: string
  messages: Message[]
  status: 'negotiating' | 'offer-made' | 'counter-offer' | 'deal-agreed' | 'logistics-pending' | 'completed'
  lastMessageAt: Date
}

// Mock data for demonstration
export const mockListings: Listing[] = [
  {
    id: '1',
    title: 'Copper Wire Scrap - High Quality',
    categoryId: 'metal',
    subcategory: 'Copper Wire',
    quantity: 500,
    unit: 'kg',
    frequency: 'monthly',
    location: 'Mumbai',
    pincode: '400001',
    description: 'High-grade copper wire scrap from electrical manufacturing. Clean and sorted. Perfect for recycling.',
    price: 450,
    images: [],
    pickupAvailable: true,
    deliveryAvailable: false,
    sellerId: 'seller1',
    sellerName: 'Magical Metals Co.',
    sellerRating: 4.8,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    title: 'Office Paper Waste - Sorted',
    categoryId: 'paper',
    subcategory: 'Office Paper',
    quantity: 2,
    unit: 'tonnes',
    frequency: 'weekly',
    location: 'Delhi',
    pincode: '110001',
    description: 'Clean office paper waste from IT companies. Already sorted and bundled. Great for paper recycling mills.',
    price: 12,
    images: [],
    pickupAvailable: true,
    deliveryAvailable: true,
    sellerId: 'seller2',
    sellerName: 'Parchment Recyclers',
    sellerRating: 4.5,
    createdAt: new Date('2024-01-10'),
  },
  {
    id: '3',
    title: 'Circuit Boards - Mixed Electronics',
    categoryId: 'ewaste',
    subcategory: 'Circuit Boards',
    quantity: 200,
    unit: 'kg',
    frequency: 'one-time',
    location: 'Bangalore',
    pincode: '560001',
    description: 'Mixed circuit boards from old computers and electronics. Contains recoverable precious metals.',
    price: 180,
    images: [],
    pickupAvailable: false,
    deliveryAvailable: true,
    sellerId: 'seller3',
    sellerName: 'Muggle Tech Disposals',
    sellerRating: 4.9,
    createdAt: new Date('2024-01-20'),
  },
  {
    id: '4',
    title: 'Cotton Fabric Scraps',
    categoryId: 'textile',
    subcategory: 'Cotton Scraps',
    quantity: 300,
    unit: 'kg',
    frequency: 'ongoing',
    location: 'Surat',
    pincode: '395001',
    description: 'Pure cotton fabric scraps from garment manufacturing. Various colors available. Ideal for recycled yarn production.',
    price: 35,
    images: [],
    pickupAvailable: true,
    deliveryAvailable: true,
    sellerId: 'seller4',
    sellerName: 'Robe Makers Guild',
    sellerRating: 4.7,
    createdAt: new Date('2024-01-18'),
  },
  {
    id: '5',
    title: 'Food Waste for Biogas',
    categoryId: 'organic',
    subcategory: 'Food Waste',
    quantity: 5,
    unit: 'tonnes',
    frequency: 'weekly',
    location: 'Pune',
    pincode: '411001',
    description: 'Kitchen food waste from hotel chain. Rich in organic content. Perfect for biogas production.',
    price: 5,
    images: [],
    pickupAvailable: true,
    deliveryAvailable: false,
    sellerId: 'seller5',
    sellerName: 'Great Hall Kitchens',
    sellerRating: 4.6,
    createdAt: new Date('2024-01-22'),
  },
  {
    id: '6',
    title: 'Used Lubricating Oil',
    categoryId: 'fuel',
    subcategory: 'Used Oil',
    quantity: 1000,
    unit: 'litres',
    frequency: 'monthly',
    location: 'Chennai',
    pincode: '600001',
    description: 'Used lubricating oil from automobile service center. Suitable for re-refining.',
    price: 25,
    images: [],
    pickupAvailable: false,
    deliveryAvailable: true,
    sellerId: 'seller6',
    sellerName: 'Broomstick Services',
    sellerRating: 4.4,
    createdAt: new Date('2024-01-12'),
  },
]

export const mockConversations: Conversation[] = [
  {
    id: 'conv1',
    listingId: '1',
    listing: mockListings[0],
    buyerId: 'buyer1',
    buyerName: 'Green Recyclers Ltd',
    sellerId: 'seller1',
    sellerName: 'Magical Metals Co.',
    status: 'negotiating',
    lastMessageAt: new Date('2024-01-25T10:30:00'),
    messages: [
      {
        id: 'm1',
        senderId: 'buyer1',
        content: 'Hi, I am interested in your copper wire scrap. Is the full 500kg available?',
        timestamp: new Date('2024-01-25T10:00:00'),
        type: 'text',
      },
      {
        id: 'm2',
        senderId: 'seller1',
        content: 'Yes, the full quantity is available. Would you like to discuss pricing?',
        timestamp: new Date('2024-01-25T10:15:00'),
        type: 'text',
      },
      {
        id: 'm3',
        senderId: 'buyer1',
        content: 'I would like to make an offer',
        timestamp: new Date('2024-01-25T10:30:00'),
        type: 'offer',
        offerAmount: 420,
      },
    ],
  },
  {
    id: 'conv2',
    listingId: '3',
    listing: mockListings[2],
    buyerId: 'buyer1',
    buyerName: 'Green Recyclers Ltd',
    sellerId: 'seller3',
    sellerName: 'Muggle Tech Disposals',
    status: 'deal-agreed',
    lastMessageAt: new Date('2024-01-24T15:00:00'),
    messages: [
      {
        id: 'm4',
        senderId: 'buyer1',
        content: 'Great listing! Can you do Rs 160/kg for the circuit boards?',
        timestamp: new Date('2024-01-24T14:00:00'),
        type: 'offer',
        offerAmount: 160,
      },
      {
        id: 'm5',
        senderId: 'seller3',
        content: 'I can do Rs 170/kg as the final price.',
        timestamp: new Date('2024-01-24T14:30:00'),
        type: 'counter',
        offerAmount: 170,
      },
      {
        id: 'm6',
        senderId: 'buyer1',
        content: 'Deal! Let us proceed with the logistics.',
        timestamp: new Date('2024-01-24T15:00:00'),
        type: 'deal',
      },
    ],
  },
]

// Stats for dashboards
export const sellerStats = {
  totalWasteListed: 2500,
  wasteListedUnit: 'kg',
  wasteSold: 1800,
  wasteSoldUnit: 'kg',
  totalRevenue: 324000,
  co2Diverted: 4500,
  categoryBreakdown: [
    { name: 'Metal', value: 800, color: '#71797E' },
    { name: 'Paper', value: 600, color: '#F39C12' },
    { name: 'E-Waste', value: 400, color: '#3498DB' },
    { name: 'Organic', value: 200, color: '#27AE60' },
  ],
  monthlyRevenue: [
    { month: 'Jan', revenue: 45000 },
    { month: 'Feb', revenue: 52000 },
    { month: 'Mar', revenue: 48000 },
    { month: 'Apr', revenue: 61000 },
    { month: 'May', revenue: 55000 },
    { month: 'Jun', revenue: 63000 },
  ],
}

export const buyerStats = {
  categoriesExplored: 6,
  itemsSaved: 12,
  purchasesMade: 8,
  co2Saved: 2800,
  totalSpent: 156000,
  recentSearches: ['copper wire', 'circuit boards', 'cotton scraps', 'cardboard'],
}
