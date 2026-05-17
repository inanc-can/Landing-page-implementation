import { useState } from 'react';
import { Link } from 'react-router';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Leaf,
  Package,
  Clock,
  Euro,
  Plus,
  TrendingUp,
  Star,
  Bell,
  CheckCircle,
  Calendar,
  Search,
  ArrowLeft,
  User,
  LogOut,
  Settings,
  LayoutDashboard,
  Archive,
  BarChart3,
  Menu,
  X,
  MapPin,
  Image,
  Users,
  AlertCircle,
  Info
} from 'lucide-react';

export function SellerDashboard() {
  const [archiveFilter, setArchiveFilter] = useState('all');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [listingsTab, setListingsTab] = useState<'active' | 'create' | 'archive'>('active');

  // Create/Edit listing form state
  const [editingListingId, setEditingListingId] = useState<number | null>(null);
  const [productName, setProductName] = useState('');
  const [category, setCategory] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [pricePerKg, setPricePerKg] = useState(0);
  const [qualityGrade, setQualityGrade] = useState<'A' | 'B'>('A');
  const [groupBuyEnabled, setGroupBuyEnabled] = useState(false);
  const [uploadedPhotos, setUploadedPhotos] = useState<number>(0);
  const [pickupStart, setPickupStart] = useState('10:00');
  const [pickupEnd, setPickupEnd] = useState('13:00');

  // Calculate estimated savings (40% discount from standard wholesale)
  const standardWholesalePrice = pricePerKg / 0.6; // Assuming 40% discount
  const estimatedSavings = ((standardWholesalePrice - pricePerKg) / standardWholesalePrice * 100).toFixed(0);

  // Mock data
  const todayStats = {
    activeListings: 12,
    earnedToday: 234.80
  };

  const cumulativeStats = {
    totalKgSold: 1247.5,
    totalEarnings: 8945.30,
    wasteRedirected: 1247.5,
    avgRating: 4.8
  };

  const [activeListings, setActiveListings] = useState([
    {
      id: 1,
      product: 'Organic Tomatoes',
      category: 'vegetables',
      qtyRemaining: 15,
      originalQty: 20,
      pickupTime: '2h 15m',
      status: 'available',
      pricePerKg: 3.50,
      qualityGrade: 'A' as 'A' | 'B',
      pickupStart: '14:00',
      pickupEnd: '18:00'
    },
    {
      id: 2,
      product: 'Fresh Strawberries',
      category: 'fruit',
      qtyRemaining: 8,
      originalQty: 10,
      pickupTime: '1h 45m',
      status: 'available',
      pricePerKg: 4.20,
      qualityGrade: 'A' as 'A' | 'B',
      pickupStart: '12:00',
      pickupEnd: '16:00'
    },
    {
      id: 3,
      product: 'Bell Peppers Mix',
      category: 'vegetables',
      qtyRemaining: 12,
      originalQty: 12,
      pickupTime: '3h 30m',
      status: 'available',
      pricePerKg: 2.80,
      qualityGrade: 'B' as 'A' | 'B',
      pickupStart: '10:00',
      pickupEnd: '14:00'
    },
    {
      id: 4,
      product: 'Seasonal Apples',
      category: 'fruit',
      qtyRemaining: 5,
      originalQty: 25,
      pickupTime: '45m',
      status: 'available',
      pricePerKg: 2.20,
      qualityGrade: 'A' as 'A' | 'B',
      pickupStart: '11:00',
      pickupEnd: '13:00'
    }
  ]);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'purchase',
      title: 'New purchase',
      message: 'Café Schwabing purchased 5kg of Organic Tomatoes',
      time: '5 minutes ago',
      unread: true
    },
    {
      id: 2,
      type: 'pickup',
      title: 'Pickup completed',
      message: 'Restaurant Ludwig picked up 8kg of Fresh Basil',
      time: '32 minutes ago',
      unread: true
    },
    {
      id: 3,
      type: 'review',
      title: 'New review',
      message: 'Bistro Maximilianstraße left a 5-star review',
      time: '1 hour ago',
      unread: false
    },
    {
      id: 4,
      type: 'purchase',
      title: 'New purchase',
      message: 'Pizzeria Mario purchased 3kg of Mozzarella',
      time: '2 hours ago',
      unread: false
    }
  ]);

  const handleDeleteNotification = (notificationId: number) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  const handleMarkAsRead = (notificationId: number) => {
    setNotifications(prev => prev.map(n =>
      n.id === notificationId ? { ...n, unread: false } : n
    ));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const allPastListings = [
    {
      id: 1,
      product: 'Basil',
      date: '2026-05-16',
      qtySold: '8 kg',
      earned: '€45.60',
      buyer: 'Restaurant Ludwig'
    },
    {
      id: 2,
      product: 'Cherry Tomatoes',
      date: '2026-05-16',
      qtySold: '12 kg',
      earned: '€67.20',
      buyer: 'Café Schwabing'
    },
    {
      id: 3,
      product: 'Mixed Salad',
      date: '2026-05-15',
      qtySold: '6 kg',
      earned: '€28.80',
      buyer: 'Bistro Maximilianstraße'
    },
    {
      id: 4,
      product: 'Fresh Herbs Bundle',
      date: '2026-05-14',
      qtySold: '4 kg',
      earned: '€35.00',
      buyer: 'Restaurant Ludwig'
    },
    {
      id: 5,
      product: 'Seasonal Mushrooms',
      date: '2026-05-12',
      qtySold: '10 kg',
      earned: '€89.00',
      buyer: 'Pizzeria Mario'
    }
  ];

  const getFilteredPastListings = () => {
    const today = new Date('2026-05-16');
    const todayStr = '2026-05-16';

    return allPastListings.filter(listing => {
      if (archiveFilter === 'all') return true;
      if (archiveFilter === 'today') return listing.date === todayStr;
      if (archiveFilter === 'week') {
        const listingDate = new Date(listing.date);
        const weekAgo = new Date(today);
        weekAgo.setDate(weekAgo.getDate() - 7);
        return listingDate >= weekAgo;
      }
      if (archiveFilter === 'month') {
        const listingDate = new Date(listing.date);
        const monthAgo = new Date(today);
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        return listingDate >= monthAgo;
      }
      return true;
    });
  };

  const pastListings = getFilteredPastListings();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-primary hover:bg-primary';
      default:
        return '';
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'purchase':
        return <Package className="h-4 w-4" />;
      case 'pickup':
        return <CheckCircle className="h-4 w-4" />;
      case 'review':
        return <Star className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const handleEditListing = (listingId: number) => {
    const listing = activeListings.find(l => l.id === listingId);
    if (listing) {
      setEditingListingId(listingId);
      setProductName(listing.product);
      setCategory(listing.category);
      setQuantity(listing.originalQty);
      setPricePerKg(listing.pricePerKg);
      setQualityGrade(listing.qualityGrade);
      setPickupStart(listing.pickupStart);
      setPickupEnd(listing.pickupEnd);
      setGroupBuyEnabled(listing.originalQty > 20);
      setActiveSection('listings');
      setListingsTab('create');
    }
  };

  const handleSaveListing = () => {
    if (editingListingId) {
      // Update existing listing
      setActiveListings(prev => prev.map(listing =>
        listing.id === editingListingId
          ? {
              ...listing,
              product: productName,
              category,
              originalQty: quantity,
              qtyRemaining: quantity,
              pricePerKg,
              qualityGrade,
              pickupStart,
              pickupEnd
            }
          : listing
      ));
      alert('Listing updated successfully!');
    } else {
      // Create new listing
      const newListing = {
        id: activeListings.length + 1,
        product: productName,
        category,
        qtyRemaining: quantity,
        originalQty: quantity,
        pickupTime: '3h 30m',
        status: 'available' as 'available' | 'reserved',
        pricePerKg,
        qualityGrade,
        pickupStart,
        pickupEnd
      };
      setActiveListings(prev => [...prev, newListing]);
      alert('Listing published successfully!');
    }

    // Reset form
    setEditingListingId(null);
    setProductName('');
    setCategory('');
    setQuantity(0);
    setPricePerKg(0);
    setQualityGrade('A');
    setPickupStart('10:00');
    setPickupEnd('13:00');
    setGroupBuyEnabled(false);
    setUploadedPhotos(0);
    setListingsTab('active');
  };

  const handleCancelEdit = () => {
    setEditingListingId(null);
    setProductName('');
    setCategory('');
    setQuantity(0);
    setPricePerKg(0);
    setQualityGrade('A');
    setPickupStart('10:00');
    setPickupEnd('13:00');
    setGroupBuyEnabled(false);
    setUploadedPhotos(0);
    setListingsTab('active');
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/seller/dashboard' },
    { id: 'listings', label: 'Listings', icon: Package, path: '/seller/dashboard' },
    { id: 'notifications', label: 'Notifications', icon: Bell, path: '/seller/dashboard' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/seller/settings' },
  ];

  return (
    <div className="h-screen overflow-hidden bg-background flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-background border-r transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="h-16 flex items-center justify-between px-4 border-b">
            <Link to="/seller/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Leaf className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight">IsarKiste</span>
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
                const isActive = activeSection === item.id;

                if (item.id === 'settings') {
                  return (
                    <Link
                      key={item.id}
                      to={item.path}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                      }`}
                    >
                      <Icon className="h-5 w-5 flex-shrink-0" />
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveSection(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                    }`}
                  >
                    <Icon className="h-5 w-5 flex-shrink-0" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* User Section */}
          <div className="p-4 border-t">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">Ferretti Produce</p>
                <p className="text-xs text-muted-foreground truncate">Seller Account</p>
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
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        {/* Header */}
        <header className="h-16 border-b bg-background sticky top-0 z-30 flex items-center px-4 lg:px-6">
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
                <h1 className="text-xl font-bold">
                  {navItems.find(item => item.id === activeSection)?.label || 'Dashboard'}
                </h1>
                <p className="text-sm text-muted-foreground hidden sm:block">
                  Manage your produce listings and sales
                </p>
              </div>
            </div>

          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 min-h-0 overflow-y-auto">
          <div className="p-4 lg:p-6 max-w-7xl mx-auto">
            {/* Welcome Section */}
            {activeSection === 'dashboard' && (
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Welcome back, Ferretti Produce</h2>
                <p className="text-muted-foreground">Here's what's happening with your listings today</p>
              </div>
            )}

            {/* Dashboard View */}
            {activeSection === 'dashboard' && (
              <>
                {/* Today's Summary Tiles */}
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Active Listings</p>
                  <p className="text-3xl font-bold">{todayStats.activeListings}</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Package className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Earned Today</p>
                  <p className="text-3xl font-bold">€{todayStats.earnedToday.toFixed(2)}</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-green-500/10 flex items-center justify-center">
                  <Euro className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Active Listings & New Listing Button */}
          <div className="lg:col-span-2 space-y-6">
            {/* New Listing Button */}
            <Button size="lg" className="w-full" onClick={() => {
              setActiveSection('listings');
              setListingsTab('create');
            }}>
              <Plus className="mr-2 h-5 w-5" />
              Create New Listing
            </Button>

            {/* Active Listings Table */}
            <Card>
              <CardHeader>
                <CardTitle>Active Listings</CardTitle>
                <CardDescription>
                  Manage your current produce listings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeListings.map((listing) => (
                    <div
                      key={listing.id}
                      className="p-4 border rounded-lg hover:bg-accent transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold">{listing.product}</h3>
                            <Badge variant="outline" className="text-xs">
                              {listing.category}
                            </Badge>
                          </div>
                        </div>
                        <Badge className={getStatusColor(listing.status)}>
                          {listing.status}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground mb-1">Remaining</p>
                          <p className="font-medium">{listing.qtyRemaining}</p>
                          <p className="text-xs text-muted-foreground">of {listing.originalQty}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground mb-1">Pickup in</p>
                          <p className="font-medium flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {listing.pickupTime}
                          </p>
                        </div>
                        <div className="flex items-end justify-end">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditListing(listing.id)}
                          >
                            Edit
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Cumulative Stats */}
            <Card>
              <CardHeader>
                <CardTitle>All-Time Performance</CardTitle>
                <CardDescription>
                  Your cumulative impact on the platform
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-primary" />
                        <span className="text-sm text-muted-foreground">Total kg Sold</span>
                      </div>
                      <span className="text-xl font-bold">{cumulativeStats.totalKgSold} kg</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Euro className="h-5 w-5 text-green-600" />
                        <span className="text-sm text-muted-foreground">Total Earnings</span>
                      </div>
                      <span className="text-xl font-bold">€{cumulativeStats.totalEarnings.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Leaf className="h-5 w-5 text-green-600" />
                        <span className="text-sm text-muted-foreground">Waste Redirected</span>
                      </div>
                      <span className="text-xl font-bold">{cumulativeStats.wasteRedirected} kg</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Star className="h-5 w-5 text-[#fe6b00]" />
                        <span className="text-sm text-muted-foreground">Average Rating</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-xl font-bold">{cumulativeStats.avgRating}</span>
                        <Star className="h-4 w-4 fill-[#fe6b00] text-[#fe6b00]" />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Archive of Past Listings */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Past Listings</CardTitle>
                    <CardDescription>
                      Review your completed sales
                    </CardDescription>
                  </div>
                  <Select value={archiveFilter} onValueChange={setArchiveFilter}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Time</SelectItem>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="week">This Week</SelectItem>
                      <SelectItem value="month">This Month</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {pastListings.map((listing) => (
                    <div
                      key={listing.id}
                      className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent transition-colors"
                    >
                      <div className="flex-1">
                        <p className="font-medium">{listing.product}</p>
                        <p className="text-sm text-muted-foreground">{listing.buyer}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                          <p className="text-sm font-medium">{listing.qtySold}</p>
                          <p className="text-xs text-muted-foreground">
                            <Calendar className="inline h-3 w-3 mr-1" />
                            {listing.date}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-green-600">{listing.earned}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Notifications */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notifications
                </CardTitle>
                <CardDescription>
                  Recent activity and updates
                </CardDescription>
              </CardHeader>
              <CardContent>
                {notifications.length === 0 ? (
                  <div className="text-center py-8">
                    <Bell className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">No new notifications</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3">
                      {notifications.slice(0, 4).map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-3 rounded-lg border transition-colors cursor-pointer ${
                            notification.unread ? 'bg-primary/5 border-primary/20' : 'hover:bg-accent'
                          }`}
                          onClick={() => setActiveSection('notifications')}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                              notification.type === 'purchase' ? 'bg-primary/10 text-primary' :
                              notification.type === 'pickup' ? 'bg-green-500/10 text-green-600' :
                              'bg-[#fe6b00]/10 text-[#fe6b00]'
                            }`}>
                              {getNotificationIcon(notification.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2 mb-1">
                                <p className="font-medium text-sm">{notification.title}</p>
                                {notification.unread && (
                                  <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0 mt-1" />
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground mb-1">
                                {notification.message}
                              </p>
                              <p className="text-xs text-muted-foreground">{notification.time}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button
                      variant="ghost"
                      className="w-full mt-4"
                      onClick={() => setActiveSection('notifications')}
                    >
                      View All Notifications
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
              </>
            )}

            {/* Listings View */}
            {activeSection === 'listings' && (
              <Tabs value={listingsTab} onValueChange={(value) => setListingsTab(value as 'active' | 'create' | 'archive')} className="space-y-6">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="active">Active</TabsTrigger>
                  <TabsTrigger value="create">Create New</TabsTrigger>
                  <TabsTrigger value="archive">Past Listings</TabsTrigger>
                </TabsList>

                {/* Active Tab */}
                <TabsContent value="active" className="space-y-4">
                  {activeListings.map((listing) => (
                    <Card key={listing.id}>
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold">{listing.product}</h3>
                              <Badge variant="outline" className="text-xs uppercase">
                                {listing.category}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">€{listing.pricePerKg.toFixed(2)}/kg</p>
                          </div>
                          <Badge className={getStatusColor(listing.status)}>
                            {listing.status}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground mb-1">Remaining</p>
                            <p className="font-medium">{listing.qtyRemaining} kg</p>
                            <p className="text-xs text-muted-foreground">of {listing.originalQty} kg</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground mb-1">Pickup in</p>
                            <p className="font-medium flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {listing.pickupTime}
                            </p>
                          </div>
                          <div className="flex items-end justify-end">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEditListing(listing.id)}
                            >
                              Edit
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>

                {/* Create Tab */}
                <TabsContent value="create">
                  <Card>
                    <CardHeader>
                      <CardTitle>{editingListingId ? 'Edit Listing' : 'Create New Listing'}</CardTitle>
                      <CardDescription>
                        {editingListingId ? 'Update your produce listing details' : 'Add a new produce listing to the marketplace'}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Product Details */}
                      <div className="space-y-4">
                        <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                          Product Details
                        </h3>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="product-name">
                              Product Name <span className="text-destructive">*</span>
                            </Label>
                            <Input
                              id="product-name"
                              placeholder="e.g., Organic Tomatoes"
                              value={productName}
                              onChange={(e) => setProductName(e.target.value)}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="category">
                              Category <span className="text-destructive">*</span>
                            </Label>
                            <Select value={category} onValueChange={setCategory}>
                              <SelectTrigger id="category">
                                <SelectValue placeholder="Select category" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="fruit">Fruit</SelectItem>
                                <SelectItem value="vegetables">Vegetables</SelectItem>
                                <SelectItem value="meat">Meat</SelectItem>
                                <SelectItem value="fish">Fish</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label>
                            Quality Grade <span className="text-destructive">*</span>
                          </Label>
                          <div className="grid grid-cols-2 gap-3">
                            <button
                              type="button"
                              onClick={() => setQualityGrade('A')}
                              className={`p-4 border-2 rounded-lg text-left transition-all ${
                                qualityGrade === 'A'
                                  ? 'border-primary bg-primary/5'
                                  : 'border-muted-foreground/30 hover:border-muted-foreground/50'
                              }`}
                            >
                              <div className="flex items-center gap-2 mb-2">
                                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                                  <Star className="h-5 w-5 text-primary" />
                                </div>
                                <span className="font-semibold">Grade A</span>
                              </div>
                              <p className="text-xs text-muted-foreground">
                                Premium quality, perfect appearance
                              </p>
                            </button>
                            <button
                              type="button"
                              onClick={() => setQualityGrade('B')}
                              className={`p-4 border-2 rounded-lg text-left transition-all ${
                                qualityGrade === 'B'
                                  ? 'border-primary bg-primary/5'
                                  : 'border-muted-foreground/30 hover:border-muted-foreground/50'
                              }`}
                            >
                              <div className="flex items-center gap-2 mb-2">
                                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                                  <CheckCircle className="h-5 w-5 text-primary" />
                                </div>
                                <span className="font-semibold">Grade B</span>
                              </div>
                              <p className="text-xs text-muted-foreground">
                                Good quality, minor cosmetic flaws
                              </p>
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Pricing & Quantity */}
                      <div className="space-y-4">
                        <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                          Pricing & Quantity
                        </h3>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="quantity">
                              Quantity (kg) <span className="text-destructive">*</span>
                            </Label>
                            <Input
                              id="quantity"
                              type="number"
                              placeholder="e.g., 20"
                              value={quantity || ''}
                              onChange={(e) => {
                                const val = parseFloat(e.target.value) || 0;
                                setQuantity(val);
                                setGroupBuyEnabled(val > 20);
                              }}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="price">
                              Price per kg (€) <span className="text-destructive">*</span>
                            </Label>
                            <Input
                              id="price"
                              type="number"
                              step="0.01"
                              placeholder="e.g., 3.50"
                              value={pricePerKg || ''}
                              onChange={(e) => setPricePerKg(parseFloat(e.target.value) || 0)}
                              required
                            />
                          </div>
                        </div>

                        {pricePerKg > 0 && (
                          <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                            <div className="flex items-center gap-2">
                              <TrendingUp className="h-5 w-5 text-green-600" />
                              <div>
                                <p className="text-sm font-semibold text-green-900">
                                  Estimated Buyer Savings: {estimatedSavings}%
                                </p>
                                <p className="text-xs text-green-700">
                                  vs. standard wholesale price of €{standardWholesalePrice.toFixed(2)}/kg
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Photos */}
                      <div className="space-y-4">
                        <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                          Product Photos
                        </h3>
                        <div className="space-y-2">
                          <Label>Upload Photos (up to 5)</Label>
                          <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                            <Image className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground mb-1">
                              Click to upload or drag and drop
                            </p>
                            <p className="text-xs text-muted-foreground">
                              JPG, PNG or WebP (max. 5 photos, 5MB each)
                            </p>
                          </div>
                          {uploadedPhotos > 0 && (
                            <p className="text-sm text-muted-foreground">
                              {uploadedPhotos} photo{uploadedPhotos > 1 ? 's' : ''} uploaded
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Pickup Details */}
                      <div className="space-y-4">
                        <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                          Pickup Details
                        </h3>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="pickup-start">
                              Pickup Window Start <span className="text-destructive">*</span>
                            </Label>
                            <Input
                              id="pickup-start"
                              type="time"
                              value={pickupStart}
                              onChange={(e) => setPickupStart(e.target.value)}
                              required
                            />
                            <p className="text-xs text-muted-foreground">
                              Must be within today's market hours
                            </p>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="pickup-end">
                              Pickup Window End <span className="text-destructive">*</span>
                            </Label>
                            <Input
                              id="pickup-end"
                              type="time"
                              value={pickupEnd}
                              onChange={(e) => setPickupEnd(e.target.value)}
                              required
                            />
                            <p className="text-xs text-muted-foreground">
                              Market closes at 13:00
                            </p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="stand-location">
                            Stand Location <span className="text-destructive">*</span>
                          </Label>
                          <div className="flex gap-2">
                            <div className="flex-1 relative">
                              <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                              <Input
                                id="stand-location"
                                defaultValue="Stand 47, Halle B, Großmarkthalle München Sendling"
                                className="pl-9"
                                readOnly
                                required
                              />
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Auto-populated from your profile, editable if needed
                          </p>
                        </div>
                      </div>

                      {/* Group Buy Option */}
                      {quantity > 20 && (
                        <div className="space-y-4">
                          <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                            Group Buy Option
                          </h3>
                          <div className="flex items-start space-x-3 p-4 border rounded-lg">
                            <input
                              type="checkbox"
                              id="group-buy"
                              checked={groupBuyEnabled}
                              onChange={(e) => setGroupBuyEnabled(e.target.checked)}
                              className="h-5 w-5 mt-0.5"
                            />
                            <div className="flex-1">
                              <label
                                htmlFor="group-buy"
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer flex items-center gap-2"
                              >
                                <Users className="h-4 w-4" />
                                Enable Group Buy
                              </label>
                              <p className="text-sm text-muted-foreground mt-1">
                                Allow multiple buyers to split this lot (recommended for quantities over 20kg)
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Info Box */}
                      <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                        <Info className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <div className="text-sm text-muted-foreground">
                          <p className="font-medium text-foreground mb-1">Before you publish:</p>
                          <ul className="space-y-1 list-disc list-inside">
                            <li>Ensure all photos clearly show the product</li>
                            <li>Price competitively to attract quick buyers</li>
                            <li>Be available during pickup window for buyer coordination</li>
                          </ul>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        {editingListingId && (
                          <Button
                            variant="outline"
                            className="flex-1"
                            size="lg"
                            onClick={handleCancelEdit}
                          >
                            Cancel
                          </Button>
                        )}
                        <Button
                          className="flex-1"
                          size="lg"
                          onClick={handleSaveListing}
                        >
                          {editingListingId ? (
                            <>
                              <CheckCircle className="mr-2 h-5 w-5" />
                              Update Listing
                            </>
                          ) : (
                            <>
                              <Plus className="mr-2 h-5 w-5" />
                              Publish Listing
                            </>
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Archive Tab */}
                <TabsContent value="archive" className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold">Sales History</h3>
                      <p className="text-sm text-muted-foreground">Review your completed listings</p>
                    </div>
                    <Select value={archiveFilter} onValueChange={setArchiveFilter}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Time</SelectItem>
                        <SelectItem value="today">Today</SelectItem>
                        <SelectItem value="week">This Week</SelectItem>
                        <SelectItem value="month">This Month</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3">
                    {pastListings.map((listing) => (
                      <Card key={listing.id}>
                        <CardContent className="pt-6">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <p className="font-medium">{listing.product}</p>
                              <p className="text-sm text-muted-foreground">{listing.buyer}</p>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="text-right hidden sm:block">
                                <p className="text-sm font-medium">{listing.qtySold}</p>
                                <p className="text-xs text-muted-foreground">
                                  <Calendar className="inline h-3 w-3 mr-1" />
                                  {listing.date}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="font-semibold text-green-600">{listing.earned}</p>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            )}

            {/* Notifications View */}
            {activeSection === 'notifications' && (
              <div className="space-y-6">
                {/* Notification Actions */}
                {notifications.length > 0 && (
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">
                      {notifications.filter(n => n.unread).length} unread notifications
                    </div>
                    <div className="flex gap-2">
                      {notifications.some(n => n.unread) && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleMarkAllAsRead}
                        >
                          Mark All as Read
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleClearAll}
                      >
                        Clear All
                      </Button>
                    </div>
                  </div>
                )}

                {/* Notifications List */}
                {notifications.length === 0 ? (
                  <Card>
                    <CardContent className="pt-12 pb-12 text-center">
                      <div className="h-16 w-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                        <Bell className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <h3 className="font-semibold text-lg mb-2">No notifications</h3>
                      <p className="text-sm text-muted-foreground">
                        You're all caught up! New notifications will appear here.
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {notifications.map((notification) => (
                      <Card key={notification.id} className={notification.unread ? 'border-primary/20' : ''}>
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-3">
                            <div className={`h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                              notification.type === 'purchase' ? 'bg-primary/10 text-primary' :
                              notification.type === 'pickup' ? 'bg-green-500/10 text-green-600' :
                              'bg-[#fe6b00]/10 text-[#fe6b00]'
                            }`}>
                              {getNotificationIcon(notification.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2 mb-1">
                                <p className="font-medium">{notification.title}</p>
                                {notification.unread && (
                                  <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0 mt-1" />
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground mb-1">
                                {notification.message}
                              </p>
                              <p className="text-xs text-muted-foreground mb-3">{notification.time}</p>

                              {/* Notification Actions */}
                              <div className="flex gap-2">
                                {notification.unread && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleMarkAsRead(notification.id)}
                                  >
                                    Mark as Read
                                  </Button>
                                )}
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleDeleteNotification(notification.id)}
                                  className="text-destructive hover:text-destructive"
                                >
                                  <X className="h-4 w-4 mr-1" />
                                  Delete
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  );
}
