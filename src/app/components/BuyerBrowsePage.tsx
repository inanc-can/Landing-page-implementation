import { useState } from 'react';
import { Link } from 'react-router';
import { Search, X, Bell, Map, Star, Calendar, Package, MapPin, ChevronLeft, ChevronRight, Filter, ShoppingBag, User, Settings, Trash2, Leaf, LogOut, Menu, LayoutDashboard } from 'lucide-react';
import { Button } from './ui/button';
import { MapView } from './MapView';

interface Notification {
  id: string;
  type: 'new-listing' | 'pickup-reminder' | 'rate-transaction';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
}

interface Listing {
  id: string;
  name: string;
  image: string;
  quality: 'A' | 'B' | 'C';
  pricePerKg: number;
  quantityRemaining: number;
  unit: string;
  pickupDeadline: Date;
  seller: {
    name: string;
    rating: number;
  };
  category: string;
  distance: number;
  isGroupBuy: boolean;
  location: { lat: number; lng: number };
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'new-listing',
    title: 'New Listing Matches Your Preferences',
    message: 'Organic Strawberries - Grade A - €6.00/kg',
    time: '2 hours ago',
    isRead: false,
  },
  {
    id: '2',
    type: 'pickup-reminder',
    title: 'Pickup Reminder',
    message: 'Your Organic Tomatoes pickup is tomorrow at 2 PM',
    time: '5 hours ago',
    isRead: false,
  },
  {
    id: '3',
    type: 'rate-transaction',
    title: 'Rate Your Experience',
    message: 'How was your pickup from Grünzeug GmbH?',
    time: '1 day ago',
    isRead: true,
  },
  {
    id: '4',
    type: 'new-listing',
    title: 'Group Buy Almost Full',
    message: 'Citrus Mix - Only 8 kg remaining',
    time: '1 day ago',
    isRead: true,
  },
];

const mockListings: Listing[] = [
  {
    id: '1',
    name: 'Organic Tomatoes',
    image: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=400',
    quality: 'A',
    pricePerKg: 2.50,
    quantityRemaining: 45,
    unit: 'kg',
    pickupDeadline: new Date('2026-05-16T18:00:00'),
    seller: { name: 'BioFarm Schmidt', rating: 4.8 },
    category: 'Vegetables',
    distance: 1.2,
    isGroupBuy: true,
    location: { lat: 48.1451, lng: 11.5754 }
  },
  {
    id: '2',
    name: 'Mixed Bell Peppers',
    image: 'https://images.unsplash.com/photo-1579113800032-c38bd7635818?w=400',
    quality: 'B',
    pricePerKg: 3.20,
    quantityRemaining: 28,
    unit: 'kg',
    pickupDeadline: new Date('2026-05-15T20:00:00'),
    seller: { name: 'Gemüse Müller', rating: 4.6 },
    category: 'Vegetables',
    distance: 0.8,
    isGroupBuy: false,
    location: { lat: 48.1351, lng: 11.5820 }
  },
  {
    id: '3',
    name: 'Seasonal Fruit Mix',
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400',
    quality: 'A',
    pricePerKg: 4.00,
    quantityRemaining: 60,
    unit: 'kg',
    pickupDeadline: new Date('2026-05-17T12:00:00'),
    seller: { name: 'Obst Wagner', rating: 4.9 },
    category: 'Fruits',
    distance: 2.1,
    isGroupBuy: true,
    location: { lat: 48.1251, lng: 11.5620 }
  },
  {
    id: '4',
    name: 'Leafy Greens',
    image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=400',
    quality: 'A',
    pricePerKg: 1.80,
    quantityRemaining: 35,
    unit: 'kg',
    pickupDeadline: new Date('2026-05-15T16:00:00'),
    seller: { name: 'Grünzeug GmbH', rating: 4.7 },
    category: 'Vegetables',
    distance: 1.5,
    isGroupBuy: false,
    location: { lat: 48.1551, lng: 11.5920 }
  },
  {
    id: '5',
    name: 'Root Vegetable Assortment',
    image: 'https://images.unsplash.com/photo-1557844352-761f2565b576?w=400',
    quality: 'B',
    pricePerKg: 2.00,
    quantityRemaining: 52,
    unit: 'kg',
    pickupDeadline: new Date('2026-05-16T14:00:00'),
    seller: { name: 'Hofgut Klein', rating: 4.5 },
    category: 'Vegetables',
    distance: 3.0,
    isGroupBuy: true,
    location: { lat: 48.1151, lng: 11.5520 }
  },
  {
    id: '6',
    name: 'Premium Produce Selection',
    image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=400',
    quality: 'A',
    pricePerKg: 5.50,
    quantityRemaining: 15,
    unit: 'kg',
    pickupDeadline: new Date('2026-05-15T19:00:00'),
    seller: { name: 'Delikatessen Frank', rating: 5.0 },
    category: 'Mixed',
    distance: 0.5,
    isGroupBuy: false,
    location: { lat: 48.1651, lng: 11.6020 }
  },
  {
    id: '7',
    name: 'Organic Carrots',
    image: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=400',
    quality: 'A',
    pricePerKg: 1.50,
    quantityRemaining: 80,
    unit: 'kg',
    pickupDeadline: new Date('2026-05-16T17:00:00'),
    seller: { name: 'BioFarm Schmidt', rating: 4.8 },
    category: 'Vegetables',
    distance: 1.2,
    isGroupBuy: false,
    location: { lat: 48.1401, lng: 11.5704 }
  },
  {
    id: '8',
    name: 'Sweet Potatoes',
    image: 'https://images.unsplash.com/photo-1579113800032-c38bd7635818?w=400',
    quality: 'B',
    pricePerKg: 2.80,
    quantityRemaining: 40,
    unit: 'kg',
    pickupDeadline: new Date('2026-05-17T10:00:00'),
    seller: { name: 'Gemüse Express', rating: 4.4 },
    category: 'Vegetables',
    distance: 1.8,
    isGroupBuy: true,
    location: { lat: 48.1301, lng: 11.5870 }
  },
  {
    id: '9',
    name: 'Strawberries',
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400',
    quality: 'A',
    pricePerKg: 6.00,
    quantityRemaining: 20,
    unit: 'kg',
    pickupDeadline: new Date('2026-05-15T15:00:00'),
    seller: { name: 'Beeren Paradies', rating: 4.9 },
    category: 'Fruits',
    distance: 2.5,
    isGroupBuy: false,
    location: { lat: 48.1201, lng: 11.5570 }
  },
  {
    id: '10',
    name: 'Zucchini Bundle',
    image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=400',
    quality: 'A',
    pricePerKg: 2.20,
    quantityRemaining: 55,
    unit: 'kg',
    pickupDeadline: new Date('2026-05-16T16:00:00'),
    seller: { name: 'Grünzeug GmbH', rating: 4.7 },
    category: 'Vegetables',
    distance: 1.5,
    isGroupBuy: true,
    location: { lat: 48.1501, lng: 11.5970 }
  },
  {
    id: '11',
    name: 'Cherry Tomatoes',
    image: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=400',
    quality: 'A',
    pricePerKg: 3.80,
    quantityRemaining: 25,
    unit: 'kg',
    pickupDeadline: new Date('2026-05-15T21:00:00'),
    seller: { name: 'Tomaten König', rating: 4.6 },
    category: 'Vegetables',
    distance: 0.9,
    isGroupBuy: false,
    location: { lat: 48.1371, lng: 11.5840 }
  },
  {
    id: '12',
    name: 'Organic Apples',
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400',
    quality: 'B',
    pricePerKg: 2.90,
    quantityRemaining: 70,
    unit: 'kg',
    pickupDeadline: new Date('2026-05-17T11:00:00'),
    seller: { name: 'Obst Wagner', rating: 4.9 },
    category: 'Fruits',
    distance: 2.1,
    isGroupBuy: true,
    location: { lat: 48.1271, lng: 11.5640 }
  },
  {
    id: '13',
    name: 'Red Cabbage',
    image: 'https://images.unsplash.com/photo-1579113800032-c38bd7635818?w=400',
    quality: 'A',
    pricePerKg: 1.60,
    quantityRemaining: 48,
    unit: 'kg',
    pickupDeadline: new Date('2026-05-16T13:00:00'),
    seller: { name: 'Kohl & Co', rating: 4.5 },
    category: 'Vegetables',
    distance: 1.7,
    isGroupBuy: false,
    location: { lat: 48.1421, lng: 11.5774 }
  },
  {
    id: '14',
    name: 'Citrus Mix',
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400',
    quality: 'A',
    pricePerKg: 4.50,
    quantityRemaining: 38,
    unit: 'kg',
    pickupDeadline: new Date('2026-05-16T19:00:00'),
    seller: { name: 'Südfrüchte GmbH', rating: 4.8 },
    category: 'Fruits',
    distance: 2.3,
    isGroupBuy: true,
    location: { lat: 48.1221, lng: 11.5590 }
  },
  {
    id: '15',
    name: 'Broccoli Crowns',
    image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=400',
    quality: 'B',
    pricePerKg: 3.40,
    quantityRemaining: 32,
    unit: 'kg',
    pickupDeadline: new Date('2026-05-15T17:00:00'),
    seller: { name: 'Grünzeug GmbH', rating: 4.7 },
    category: 'Vegetables',
    distance: 1.5,
    isGroupBuy: false,
    location: { lat: 48.1521, lng: 11.5990 }
  },
  {
    id: '16',
    name: 'Yellow Onions',
    image: 'https://images.unsplash.com/photo-1557844352-761f2565b576?w=400',
    quality: 'A',
    pricePerKg: 1.20,
    quantityRemaining: 95,
    unit: 'kg',
    pickupDeadline: new Date('2026-05-17T14:00:00'),
    seller: { name: 'Hofgut Klein', rating: 4.5 },
    category: 'Vegetables',
    distance: 3.0,
    isGroupBuy: true,
    location: { lat: 48.1171, lng: 11.5540 }
  },
  {
    id: '17',
    name: 'Mixed Berries',
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400',
    quality: 'A',
    pricePerKg: 7.50,
    quantityRemaining: 18,
    unit: 'kg',
    pickupDeadline: new Date('2026-05-15T14:00:00'),
    seller: { name: 'Beeren Paradies', rating: 4.9 },
    category: 'Fruits',
    distance: 2.5,
    isGroupBuy: false,
    location: { lat: 48.1231, lng: 11.5600 }
  },
  {
    id: '18',
    name: 'Green Beans',
    image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=400',
    quality: 'A',
    pricePerKg: 3.00,
    quantityRemaining: 42,
    unit: 'kg',
    pickupDeadline: new Date('2026-05-16T15:00:00'),
    seller: { name: 'Bohnen Bauer', rating: 4.6 },
    category: 'Vegetables',
    distance: 1.9,
    isGroupBuy: true,
    location: { lat: 48.1471, lng: 11.5784 }
  },
];

type SortOption = 'newest' | 'lowest-price' | 'pickup-closing';

const ITEMS_PER_PAGE = 9;

export function BuyerBrowsePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>(['Vegetables', 'Max €5/kg', '< 2km', 'Grade A+B']);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [showMap, setShowMap] = useState(false);
  const [newMatchCount] = useState(3);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('browse');

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/buyer/dashboard' },
    { id: 'browse', label: 'Browse Listings', icon: ShoppingBag, path: '/buyer/browse' },
    { id: 'notifications', label: 'Notifications', icon: Bell, path: '/buyer/notifications' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/buyer/settings' },
  ];

  const removeFilter = (filter: string) => {
    setActiveFilters(activeFilters.filter(f => f !== filter));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'new-listing':
        return <Package className="w-5 h-5 text-[var(--primary)]" />;
      case 'pickup-reminder':
        return <Calendar className="w-5 h-5 text-[var(--secondary)]" />;
      case 'rate-transaction':
        return <Star className="w-5 h-5 text-[var(--tertiary)]" />;
      default:
        return <Bell className="w-5 h-5 text-[var(--on-surface-variant)]" />;
    }
  };

  const handleDeleteNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  const handleMarkAsRead = (notificationId: string) => {
    setNotifications(prev => prev.map(n =>
      n.id === notificationId ? { ...n, isRead: true } : n
    ));
  };

  const getTimeRemaining = (deadline: Date) => {
    const now = new Date();
    const diff = deadline.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (hours < 1) return `${minutes}m left`;
    if (hours < 24) return `${hours}h ${minutes}m left`;
    return `${Math.floor(hours / 24)}d left`;
  };

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'A': return 'bg-[var(--primary-fixed)] text-[var(--on-primary-fixed)] border-[var(--primary-fixed-dim)]';
      case 'B': return 'bg-[var(--secondary-fixed)] text-[var(--on-secondary-fixed)] border-[var(--secondary-fixed-dim)]';
      case 'C': return 'bg-[var(--secondary-fixed)] text-[var(--on-secondary-fixed)] border-[var(--secondary-fixed-dim)]';
      default: return 'bg-[var(--surface-container)] text-[var(--on-surface)] border-[var(--outline-variant)]';
    }
  };

  const sortedListings = [...mockListings].sort((a, b) => {
    switch (sortBy) {
      case 'lowest-price':
        return a.pricePerKg - b.pricePerKg;
      case 'pickup-closing':
        return a.pickupDeadline.getTime() - b.pickupDeadline.getTime();
      case 'newest':
      default:
        return 0;
    }
  });

  const totalPages = Math.ceil(sortedListings.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedListings = sortedListings.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="h-screen overflow-hidden bg-[var(--surface)] flex" style={{ fontFamily: 'var(--font-family-body)' }}>
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[var(--surface)] border-r border-[var(--outline-variant)] transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="h-16 flex items-center justify-between px-4 border-b border-[var(--outline-variant)]">
            <Link to="/buyer/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="h-8 w-8 rounded-md bg-[var(--primary)] flex items-center justify-center">
                <Leaf className="h-5 w-5 text-[var(--on-primary)]" />
              </div>
              <span className="text-xl font-bold tracking-tight" style={{ fontFamily: 'var(--font-family-heading)' }}>IsarKiste</span>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <div className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = window.location.pathname === item.path;

                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                        : 'text-[var(--on-surface-variant)] hover:bg-[var(--surface-container)] hover:text-[var(--on-surface)]'
                    }`}
                  >
                    <Icon className="h-5 w-5 flex-shrink-0" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* User Section */}
          <div className="p-4 border-t">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-md bg-[var(--surface-container)] flex items-center justify-center flex-shrink-0">
                <User className="h-5 w-5 text-[var(--primary)]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">Buyer Account</p>
                <p className="text-xs text-[var(--on-surface-variant)] truncate">Großmarkthalle</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="w-full" asChild>
              <Link to="/signin">
                <LogOut className="mr-2 h-4 w-4" />
                Log Out
              </Link>
            </Button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-[var(--on-surface)]/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        {/* Header */}
        <header className="h-16 border-b bg-[var(--surface)] sticky top-0 z-30 flex items-center px-4 lg:px-6">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-xl font-bold" style={{ fontFamily: 'var(--font-family-heading)' }}>
                  {navItems.find(item => item.id === activeSection)?.label || 'Browse'}
                </h1>
                <p className="text-sm text-[var(--on-surface-variant)] hidden sm:block">
                  Find fresh produce from local sellers
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 min-h-0 px-4 lg:px-6 py-6 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {/* Search Bar */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--on-surface-variant)]" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-[var(--outline-variant)] rounded-md bg-[var(--surface-container-lowest)] text-[var(--on-surface)] focus:ring-2 focus:ring-[var(--primary)] focus:border-[var(--primary)] outline-none"
              />
            </div>

            {/* Active Filters */}
            <div className="flex flex-wrap gap-2 mb-4">
              {activeFilters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => removeFilter(filter)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[var(--primary-fixed)] text-[var(--on-primary-fixed)] rounded-md text-sm font-medium hover:bg-[var(--primary-fixed-dim)] transition-colors"
                >
                  {filter}
                  <X className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>

            {/* Sort & View Controls */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 px-4 py-1.5 text-sm rounded-md transition-colors ${
                    showFilters ? 'bg-[var(--primary)] text-[var(--on-primary)]' : 'bg-[var(--surface-container)] text-[var(--on-surface-variant)] hover:bg-[var(--surface-container-high)]'
                  }`}
                >
                  <Filter className="w-4 h-4" />
                  Filters
                </button>
                <span className="text-sm text-[var(--on-surface-variant)]">Sort by:</span>
                <button
                  onClick={() => setSortBy('newest')}
                  className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                    sortBy === 'newest' ? 'bg-[var(--primary)] text-[var(--on-primary)]' : 'bg-[var(--surface-container)] text-[var(--on-surface-variant)] hover:bg-[var(--surface-container-high)]'
                  }`}
                >
                  Newest
                </button>
                <button
                  onClick={() => setSortBy('lowest-price')}
                  className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                    sortBy === 'lowest-price' ? 'bg-[var(--primary)] text-[var(--on-primary)]' : 'bg-[var(--surface-container)] text-[var(--on-surface-variant)] hover:bg-[var(--surface-container-high)]'
                  }`}
                >
                  Lowest price
                </button>
                <button
                  onClick={() => setSortBy('pickup-closing')}
                  className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                    sortBy === 'pickup-closing' ? 'bg-[var(--primary)] text-[var(--on-primary)]' : 'bg-[var(--surface-container)] text-[var(--on-surface-variant)] hover:bg-[var(--surface-container-high)]'
                  }`}
                >
                  Pickup closing soonest
                </button>
              </div>

              <button
                onClick={() => setShowMap(!showMap)}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-md transition-colors ${
                  showMap ? 'bg-[var(--primary)] text-[var(--on-primary)]' : 'bg-[var(--surface-container)] text-[var(--on-surface-variant)] hover:bg-[var(--surface-container-high)]'
                }`}
              >
                <Map className="w-4 h-4" />
                Map View
              </button>
            </div>

            {/* Filter Panel */}
            {showFilters && (
              <div className="bg-[var(--surface-container)] border border-[var(--outline-variant)] p-4 rounded-lg mb-6">
                <div className="grid grid-cols-4 gap-6">
                  {/* Categories */}
                  <div>
                    <h3 className="font-semibold mb-3" style={{ fontFamily: 'var(--font-family-heading)' }}>Category</h3>
                    <div className="space-y-2">
                      {['Vegetables', 'Fruits', 'Mixed', 'Dairy', 'Meat'].map((category) => (
                        <label key={category} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            className="w-4 h-4 rounded-md border-[var(--outline-variant)] text-[var(--primary)] focus:ring-[var(--primary)] accent-[var(--primary)]"
                            defaultChecked={category === 'Vegetables'}
                          />
                          <span className="text-sm text-[var(--on-surface)]">{category}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <h3 className="font-semibold mb-3" style={{ fontFamily: 'var(--font-family-heading)' }}>Price per kg</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs text-[var(--on-surface-variant)] mb-1 block">Max Price</label>
                        <input
                          type="range"
                          min="0"
                          max="10"
                          step="0.5"
                          defaultValue="5"
                          className="w-full h-2 bg-[var(--surface-container-high)] rounded-md appearance-none cursor-pointer accent-[var(--primary)]"
                        />
                        <div className="flex justify-between text-xs text-[var(--on-surface-variant)] mt-1">
                          <span>€0</span>
                          <span className="font-semibold">€5.00</span>
                          <span>€10</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Distance */}
                  <div>
                    <h3 className="font-semibold mb-3" style={{ fontFamily: 'var(--font-family-heading)' }}>Distance</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs text-[var(--on-surface-variant)] mb-1 block">Max Distance</label>
                        <input
                          type="range"
                          min="0"
                          max="10"
                          step="0.5"
                          defaultValue="2"
                          className="w-full h-2 bg-[var(--surface-container-high)] rounded-md appearance-none cursor-pointer accent-[var(--primary)]"
                        />
                        <div className="flex justify-between text-xs text-[var(--on-surface-variant)] mt-1">
                          <span>0 km</span>
                          <span className="font-semibold">2 km</span>
                          <span>10 km</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quality & Options */}
                  <div>
                    <h3 className="font-semibold mb-3" style={{ fontFamily: 'var(--font-family-heading)' }}>Quality & Options</h3>
                    <div className="space-y-2">
                      {['A', 'B', 'C'].map((grade) => (
                        <label key={grade} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            className="w-4 h-4 rounded-md border-[var(--outline-variant)] text-[var(--primary)] focus:ring-[var(--primary)] accent-[var(--primary)]"
                            defaultChecked={grade === 'A' || grade === 'B'}
                          />
                          <span className="text-sm text-[var(--on-surface)]">Grade {grade}</span>
                        </label>
                      ))}
                      <label className="flex items-center gap-2 cursor-pointer mt-3">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded-md border-[var(--outline-variant)] text-[var(--primary)] focus:ring-[var(--primary)] accent-[var(--primary)]"
                        />
                        <span className="text-sm text-[var(--on-surface)]">Group Buy Only</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Page Content */}
            {showMap ? (
              <MapView listings={sortedListings} />
            ) : (
              <>
                <div className="mb-4 text-sm text-[var(--on-surface-variant)]">
                  Showing {startIndex + 1}-{Math.min(endIndex, sortedListings.length)} of {sortedListings.length} listings
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedListings.map((listing) => (
              <Link key={listing.id} to={`/listing/${listing.id}`} className="bg-[var(--surface-container-lowest)] rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-[var(--outline-variant)]">
                {/* Image */}
                <div className="relative h-48 bg-[var(--surface-container)]">
                  <img src={listing.image} alt={listing.name} className="w-full h-full object-cover" />
                  {listing.isGroupBuy && (
                    <div className="absolute top-3 right-3 bg-[var(--secondary-container)] text-[var(--on-secondary-container)] px-3 py-1 rounded-md text-xs font-bold shadow-lg">
                      Group Buy
                    </div>
                  )}
                  <div className={`absolute top-3 left-3 px-2 py-1 rounded-md text-xs font-bold border ${getQualityColor(listing.quality)}`}>
                    Grade {listing.quality}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-semibold mb-2" style={{ fontFamily: 'var(--font-family-heading)' }}>{listing.name}</h3>

                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-2xl font-bold">€{listing.pricePerKg.toFixed(2)}</span>
                    <span className="text-sm text-[var(--on-surface-variant)]">/kg</span>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-[var(--on-surface-variant)]">
                      <Package className="w-4 h-4" />
                      <span>{listing.quantityRemaining} {listing.unit} remaining</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[var(--on-surface-variant)]">
                      <Calendar className="w-4 h-4" />
                      <span className="font-medium text-[var(--secondary)]">{getTimeRemaining(listing.pickupDeadline)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[var(--on-surface-variant)]">
                      <MapPin className="w-4 h-4" />
                      <span>{listing.distance} km away</span>
                    </div>
                  </div>

                  {/* Seller Info */}
                  <div className="flex items-center justify-between pt-3 border-t">
                    <span className="text-sm font-medium text-[var(--on-surface)]">{listing.seller.name}</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-[var(--secondary)] text-[var(--secondary)]" />
                      <span className="text-sm font-semibold">{listing.seller.rating}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border border-[var(--outline-variant)] hover:bg-[var(--surface-container)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                  const isCurrentPage = page === currentPage;
                  const shouldShow =
                    page === 1 ||
                    page === totalPages ||
                    (page >= currentPage - 1 && page <= currentPage + 1);

                  if (!shouldShow) {
                    if (page === currentPage - 2 || page === currentPage + 2) {
                      return <span key={page} className="px-2 py-2 text-[var(--on-surface-variant)]">...</span>;
                    }
                    return null;
                  }

                  return (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`min-w-[40px] px-3 py-2 rounded-lg font-medium transition-colors ${
                        isCurrentPage
                          ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                          : 'border border-[var(--outline-variant)] hover:bg-[var(--surface-container)] text-[var(--on-surface)]'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg border border-[var(--outline-variant)] hover:bg-[var(--surface-container)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
            </>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
