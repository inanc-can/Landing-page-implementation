import { useState } from 'react';
import { Link } from 'react-router';
import { Calendar, Package, MapPin, QrCode, CheckCircle, Clock, XCircle, Bell, TrendingUp, Users, Gift, Leaf, ShoppingBag, User, Settings, LayoutDashboard, Menu, X, LogOut } from 'lucide-react';
import { Button } from './ui/button';

interface Reservation {
  id: string;
  product: string;
  seller: string;
  quantity: number;
  unit: string;
  pickupWindow: { start: Date; end: Date };
  standLocation: string;
  totalPaid: number;
  qrCode: string;
}

interface Transaction {
  id: string;
  date: Date;
  product: string;
  seller: string;
  amount: number;
  status: 'completed' | 'pending' | 'cancelled';
}

interface Notification {
  id: string;
  type: 'new-listing' | 'pickup-reminder' | 'rate-transaction';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
}

const mockReservations: Reservation[] = [
  {
    id: '1',
    product: 'Organic Tomatoes',
    seller: 'BioFarm Schmidt',
    quantity: 10,
    unit: 'kg',
    pickupWindow: {
      start: new Date('2026-05-16T14:00:00'),
      end: new Date('2026-05-16T18:00:00'),
    },
    standLocation: 'Stand A-12, Hall 2',
    totalPaid: 25.00,
    qrCode: 'QR-TOM-001',
  },
  {
    id: '2',
    product: 'Mixed Bell Peppers',
    seller: 'Gemüse Müller',
    quantity: 5,
    unit: 'kg',
    pickupWindow: {
      start: new Date('2026-05-17T10:00:00'),
      end: new Date('2026-05-17T14:00:00'),
    },
    standLocation: 'Stand B-5, Hall 1',
    totalPaid: 16.00,
    qrCode: 'QR-PEP-002',
  },
];

const mockTransactions: Transaction[] = [
  {
    id: '1',
    date: new Date('2026-05-15T10:30:00'),
    product: 'Leafy Greens',
    seller: 'Grünzeug GmbH',
    amount: 18.00,
    status: 'completed',
  },
  {
    id: '2',
    date: new Date('2026-05-14T15:20:00'),
    product: 'Organic Carrots',
    seller: 'BioFarm Schmidt',
    amount: 12.00,
    status: 'completed',
  },
  {
    id: '3',
    date: new Date('2026-05-13T09:15:00'),
    product: 'Cherry Tomatoes',
    seller: 'Tomaten König',
    amount: 38.00,
    status: 'completed',
  },
  {
    id: '4',
    date: new Date('2026-05-12T16:45:00'),
    product: 'Sweet Potatoes',
    seller: 'Gemüse Express',
    amount: 22.40,
    status: 'cancelled',
  },
];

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

export function BuyerDashboard() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');

  const totalFoodSaved = 145; // kg
  const referralsMade = 3;
  const creditsEarned = 15.00;
  const isSubscriber = true;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/buyer/dashboard' },
    { id: 'browse', label: 'Browse Listings', icon: ShoppingBag, path: '/buyer/browse' },
    { id: 'notifications', label: 'Notifications', icon: Bell, path: '/buyer/notifications' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/buyer/settings' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-[var(--primary-fixed)] text-[var(--on-primary-fixed)]';
      case 'pending':
        return 'bg-[var(--secondary-fixed)] text-[var(--on-secondary-fixed)]';
      case 'cancelled':
        return 'bg-[var(--tertiary-fixed)] text-[var(--on-tertiary-fixed)]';
      default:
        return 'bg-[var(--surface-container)] text-[var(--on-surface-variant)]';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'new-listing':
        return <Package className="w-5 h-5 text-[var(--primary)]" />;
      case 'pickup-reminder':
        return <Calendar className="w-5 h-5 text-[var(--secondary)]" />;
      case 'rate-transaction':
        return <TrendingUp className="w-5 h-5 text-[var(--tertiary)]" />;
      default:
        return <Bell className="w-5 h-5 text-[var(--on-surface-variant)]" />;
    }
  };

  const formatDateTime = (date: Date) => {
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="h-screen overflow-hidden bg-[var(--surface)] text-[var(--on-surface)] flex [font-family:var(--font-family-body)]">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[var(--surface-container-lowest)] border-r border-[var(--outline-variant)] transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="h-16 flex items-center justify-between px-4 border-b border-[var(--outline-variant)]">
            <Link to="/buyer/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="h-8 w-8 rounded-md bg-[var(--primary)] flex items-center justify-center">
                <Leaf className="h-5 w-5 text-[var(--on-primary)]" />
              </div>
              <span className="text-xl font-bold tracking-tight [font-family:var(--font-family-heading)]">IsarKiste</span>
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
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors [font-family:var(--font-family-body)] ${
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
          <div className="p-4 border-t border-[var(--outline-variant)]">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-md bg-[var(--primary-fixed)] flex items-center justify-center flex-shrink-0">
                <User className="h-5 w-5 text-[var(--on-primary-fixed)]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate [font-family:var(--font-family-body)]">Buyer Account</p>
                <p className="text-xs text-[var(--on-surface-variant)] truncate [font-family:var(--font-family-body)]">Großmarkthalle</p>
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
          className="fixed inset-0 bg-[rgba(22,28,34,0.5)] z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        {/* Header */}
        <header className="h-16 border-b border-[var(--outline-variant)] bg-[var(--surface-container-lowest)] sticky top-0 z-30 flex items-center px-4 lg:px-6">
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
                <h1 className="text-xl font-bold [font-family:var(--font-family-heading)]">
                  {navItems.find(item => item.id === activeSection)?.label || 'Dashboard'}
                </h1>
                <p className="text-sm text-[var(--on-surface-variant)] hidden sm:block [font-family:var(--font-family-body)]">
                  Welcome back! Here's what's happening with your orders.
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 min-h-0 px-4 lg:px-6 py-6 overflow-y-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Active Reservations */}
            <div className="bg-[var(--surface-container-lowest)] rounded-md border border-[var(--outline-variant)]">
              <div className="px-6 py-4 border-b border-[var(--outline-variant)]">
                <h2 className="text-xl font-bold [font-family:var(--font-family-heading)]">Active Purchases</h2>
              </div>
              <div className="p-6 space-y-4">
                {mockReservations.map((reservation) => (
                  <Link key={reservation.id} to={`/order/confirmation/${reservation.id}`} className="block border border-[var(--outline-variant)] rounded-md p-4 hover:bg-[var(--surface-container)] transition-colors bg-[var(--surface-container-low)]">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1 [font-family:var(--font-family-heading)]">{reservation.product}</h3>
                        <p className="text-sm text-[var(--on-surface-variant)] mb-3 [font-family:var(--font-family-body)]">{reservation.seller}</p>

                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div className="flex items-center gap-2 text-sm text-[var(--on-surface)]">
                            <Package className="w-4 h-4 text-[var(--on-surface-variant)]" />
                            <span>{reservation.quantity} {reservation.unit}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <span className="font-semibold text-[var(--primary)]">€{reservation.totalPaid.toFixed(2)}</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-start gap-2 text-sm text-[var(--on-surface)]">
                            <Calendar className="w-4 h-4 text-[var(--on-surface-variant)] mt-0.5" />
                            <div>
                              <div className="font-medium [font-family:var(--font-family-body)]">Pickup Window</div>
                              <div className="text-[var(--on-surface-variant)]">
                                {formatDateTime(reservation.pickupWindow.start)} - {formatDateTime(reservation.pickupWindow.end).split(', ')[1]}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-start gap-2 text-sm text-[var(--on-surface-variant)]">
                            <MapPin className="w-4 h-4 text-[var(--on-surface-variant)] mt-0.5" />
                            <div>{reservation.standLocation}</div>
                          </div>
                        </div>
                      </div>

                      {/* QR Code */}
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-24 h-24 bg-[var(--primary)] rounded-md flex items-center justify-center">
                          <QrCode className="w-16 h-16 text-[var(--on-primary)]" />
                        </div>
                        <span className="text-xs text-[var(--on-surface-variant)] font-mono">{reservation.qrCode}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Transaction History */}
            <div className="bg-[var(--surface-container-lowest)] rounded-md border border-[var(--outline-variant)]">
              <div className="px-6 py-4 border-b border-[var(--outline-variant)]">
                <h2 className="text-xl font-bold [font-family:var(--font-family-heading)]">Transaction History</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[var(--surface-container)] border-b border-[var(--outline-variant)]">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-[var(--on-surface-variant)] uppercase tracking-wider [font-family:var(--font-family-body)]">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-[var(--on-surface-variant)] uppercase tracking-wider [font-family:var(--font-family-body)]">Product</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-[var(--on-surface-variant)] uppercase tracking-wider [font-family:var(--font-family-body)]">Seller</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-[var(--on-surface-variant)] uppercase tracking-wider [font-family:var(--font-family-body)]">Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-[var(--on-surface-variant)] uppercase tracking-wider [font-family:var(--font-family-body)]">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--outline-variant)]">
                    {mockTransactions.map((transaction) => (
                      <tr key={transaction.id} className="hover:bg-[var(--surface-container)]">
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {transaction.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </td>
                        <td className="px-6 py-4 text-sm">{transaction.product}</td>
                        <td className="px-6 py-4 text-sm text-[var(--on-surface-variant)]">{transaction.seller}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-[var(--primary)]">
                          €{transaction.amount.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${getStatusColor(transaction.status)}`}>
                            {getStatusIcon(transaction.status)}
                            {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column - Stats & Notifications */}
          <div className="lg:col-span-1 space-y-6">
            {/* Food Waste Counter */}
            <div className="bg-[var(--primary-fixed)] text-[var(--on-primary-fixed)] rounded-md p-6 border border-[var(--outline-variant)]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-[var(--surface-container-lowest)] rounded-md flex items-center justify-center border border-[var(--outline-variant)]">
                  <Leaf className="w-6 h-6 text-[var(--primary)]" />
                </div>
                <h3 className="font-semibold text-lg [font-family:var(--font-family-heading)]">Impact Tracker</h3>
              </div>
              <div className="mb-2">
                <div className="text-5xl font-bold mb-1 [font-family:var(--font-family-heading)]">{totalFoodSaved}</div>
                <div className="text-[var(--on-primary-fixed-variant)] [font-family:var(--font-family-body)]">kilograms saved</div>
              </div>
              <p className="text-sm text-[var(--on-primary-fixed-variant)] mt-4 [font-family:var(--font-family-body)]">
                You have helped redirect food from going to waste!
              </p>
            </div>

            {/* Notifications */}
            <div className="bg-[var(--surface-container-lowest)] rounded-md border border-[var(--outline-variant)]">
              <div className="px-6 py-4 border-b border-[var(--outline-variant)] flex items-center justify-between">
                <h3 className="font-semibold [font-family:var(--font-family-heading)]">Notifications</h3>
                {unreadCount > 0 && (
                  <span className="bg-[var(--secondary)] text-[var(--on-secondary)] text-xs font-bold rounded-md w-5 h-5 flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </div>
              <div className="divide-y divide-[var(--outline-variant)]">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 hover:bg-[var(--surface-container)] transition-colors ${!notification.isRead ? 'bg-[var(--surface-container-low)]' : ''}`}
                  >
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 mt-1">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium ${!notification.isRead ? 'text-[var(--on-surface)]' : 'text-[var(--on-surface-variant)]'}`}>
                          {notification.title}
                        </p>
                        <p className="text-sm text-[var(--on-surface-variant)] mt-1">{notification.message}</p>
                        <p className="text-xs text-[var(--on-surface-variant)] mt-2">{notification.time}</p>
                      </div>
                      {!notification.isRead && (
                        <div className="w-2 h-2 bg-[var(--primary)] rounded-md mt-2 flex-shrink-0"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        </main>
      </div>
    </div>
  );
}
