import { useState } from 'react';
import { Link } from 'react-router';
import { ShoppingBag, User, Settings, Save, ArrowLeft, Bell, LayoutDashboard, Leaf, LogOut, Menu, X, Trash2, Package, Calendar, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { AddCardModal } from './Payments/AddCardModal';
import { usePayments } from '../hooks/usePayments';
import { Checkbox } from './ui/checkbox';
import { Slider } from './ui/slider';

const categories = ['FRUIT', 'VEGETABLES', 'MEAT', 'FISH', 'OTHER'];

const mockNotifications = [
  {
    id: '1',
    type: 'new-listing' as const,
    title: 'New Listing Matches Your Preferences',
    message: 'Organic Strawberries - Grade A - €6.00/kg',
    time: '2 hours ago',
    isRead: false,
  },
  {
    id: '2',
    type: 'pickup-reminder' as const,
    title: 'Pickup Reminder',
    message: 'Your Organic Tomatoes pickup is tomorrow at 2 PM',
    time: '5 hours ago',
    isRead: false,
  },
  {
    id: '3',
    type: 'rate-transaction' as const,
    title: 'Rate Your Experience',
    message: 'How was your pickup from Grünzeug GmbH?',
    time: '1 day ago',
    isRead: true,
  },
];

export function BuyerSettingsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Account Information
  const [displayName, setDisplayName] = useState('Café Schwabing');
  const [email, setEmail] = useState('contact@cafe-schwabing.com');
  const [phone, setPhone] = useState('+49 89 123456');
  const [tradeRegistration, setTradeRegistration] = useState('HRB 123456');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Preferences
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['VEGETABLES', 'FRUIT']);
  const [keywords, setKeywords] = useState('organic, seasonal, fresh');
  const [pickupRadius, setPickupRadius] = useState([5]);
  const [pushNotifications, setPushNotifications] = useState(true);

  // Subscription
  const [currentPlan, setCurrentPlan] = useState<'free' | 'premium'>('premium');
  const [notifications] = useState(mockNotifications);

  // Payments
  const { methods, addMethod, removeMethod, setDefault } = usePayments('user_1');
  const [showAddCard, setShowAddCard] = useState(false);

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'new-listing':
        return <Package className="w-5 h-5 text-blue-600" />;
      case 'pickup-reminder':
        return <Calendar className="w-5 h-5 text-orange-600" />;
      case 'rate-transaction':
        return <TrendingUp className="w-5 h-5 text-purple-600" />;
      default:
        return <Bell className="w-5 h-5 text-gray-600" />;
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/buyer/dashboard' },
    { id: 'browse', label: 'Browse Listings', icon: ShoppingBag, path: '/buyer/browse' },
    { id: 'notifications', label: 'Notifications', icon: Bell, path: '/buyer/notifications' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/buyer/settings' },
  ];

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="h-screen overflow-hidden bg-background flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-background border-r transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="h-16 flex items-center justify-between px-4 border-b">
            <Link to="/buyer/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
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
                const isActive = window.location.pathname === item.path;

                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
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
              })}
            </div>
          </nav>

          {/* User Section */}
          <div className="p-4 border-t">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">Buyer Account</p>
                <p className="text-xs text-muted-foreground truncate">Großmarkthalle</p>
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
                <h1 className="text-xl font-bold">Settings</h1>
                <p className="text-sm text-muted-foreground hidden sm:block">
                  Manage your account and preferences
                </p>
              </div>
            </div>
            <Button onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </header>

        <main className="flex-1 min-h-0 px-4 lg:px-6 py-8 overflow-y-auto">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Account Information */}
            <Card>
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
                <CardDescription>Update your business details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="display-name">
                      Display Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="display-name"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="e.g., Café Schwabing"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">
                      Email <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="contact@business.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">
                      Phone <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+49 89 123456"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="trade-registration">
                      Trade Registration No. <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="trade-registration"
                      value={tradeRegistration}
                      onChange={(e) => setTradeRegistration(e.target.value)}
                      placeholder="e.g., HRB 123456"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Password Change */}
            <Card>
              <CardHeader>
                <CardTitle>Change Password</CardTitle>
                <CardDescription>Update your password to keep your account secure</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="new-password">New Password</Label>
                    <Input
                      id="new-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter new password"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm Password</Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                    />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Leave blank to keep your current password
                </p>
              </CardContent>
            </Card>

            {/* Search Preferences */}
            <Card>
              <CardHeader>
                <CardTitle>Search Preferences</CardTitle>
                <CardDescription>Customize your notifications and search filters</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <Label>Preferred Categories <span className="text-destructive">*</span></Label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {categories.map((category) => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox
                          id={`category-${category}`}
                          checked={selectedCategories.includes(category)}
                          onCheckedChange={() => toggleCategory(category)}
                        />
                        <label
                          htmlFor={`category-${category}`}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer capitalize"
                        >
                          {category.toLowerCase()}
                        </label>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Select categories to receive instant notifications
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="keywords">Preferred Keywords (Optional)</Label>
                  <Input
                    id="keywords"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    placeholder="e.g., organic, tomatoes, seasonal"
                  />
                  <p className="text-xs text-muted-foreground">
                    Comma-separated keywords for targeted notifications
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Maximum Pickup Radius <span className="text-destructive">*</span></Label>
                    <span className="text-sm font-medium">{pickupRadius[0]} km</span>
                  </div>
                  <Slider
                    value={pickupRadius}
                    onValueChange={setPickupRadius}
                    max={20}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                  <p className="text-xs text-muted-foreground">
                    Listings within this radius from your location
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="notifications"
                    checked={pushNotifications}
                    onCheckedChange={(checked) => setPushNotifications(checked as boolean)}
                  />
                  <label
                    htmlFor="notifications"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    Enable push notifications for new listings
                  </label>
                </div>
              </CardContent>
            </Card>

            {/* Subscription */}
            {/* Payment Methods */}
            <Card>
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
                <CardDescription>Manage saved cards and payment methods for your account.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {methods.map((m) => (
                    <div key={m.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">{m.brand} •••• {m.last4}</div>
                        <div className="text-xs text-muted-foreground">{m.isDefault ? 'Default' : ''}</div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" onClick={() => removeMethod(m.id)}>Remove</Button>
                        {!m.isDefault && (
                          <Button size="sm" onClick={() => setDefault(m.id)}>Set default</Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <Button onClick={() => setShowAddCard(true)}>Add Card</Button>
                </div>
              </CardContent>
            </Card>

            {/* Subscription */}
            <Card>
              <CardHeader>
                <CardTitle>Subscription Plan</CardTitle>
                <CardDescription>Manage your subscription tier</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      currentPlan === 'free' ? 'border-primary bg-primary/5' : 'border-border hover:border-muted-foreground'
                    }`}
                    onClick={() => setCurrentPlan('free')}
                  >
                    <div className="space-y-2">
                      <div className="font-semibold text-lg">FREE Plan</div>
                      <div className="text-2xl font-bold">€0<span className="text-sm text-muted-foreground font-normal">/month</span></div>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• 5% transaction fee</li>
                        <li>• Full access to listings</li>
                        <li>• Basic waste tracking</li>
                      </ul>
                    </div>
                  </div>

                  <div
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      currentPlan === 'premium' ? 'border-primary bg-primary/5' : 'border-border hover:border-muted-foreground'
                    }`}
                    onClick={() => setCurrentPlan('premium')}
                  >
                    <div className="space-y-2">
                      <div className="font-semibold text-lg">PREMIUM Plan</div>
                      <div className="text-2xl font-bold">€X.XX<span className="text-sm text-muted-foreground font-normal">/month</span></div>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• 0% transaction fees</li>
                        <li>• Priority notifications</li>
                        <li>• Advanced analytics</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {currentPlan === 'free' && (
                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                    <p className="text-sm">
                      💡 Upgrade to Premium to save on transaction fees and get priority access to new listings!
                    </p>
                  </div>
                )}

                {currentPlan === 'premium' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-sm text-green-900">
                      ✓ You're on the Premium plan. Enjoy 0% transaction fees and priority notifications!
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-end">
              <Button variant="outline" asChild>
                <Link to="/buyer/dashboard">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Cancel
                </Link>
              </Button>
              <Button onClick={handleSave}>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
            {/* Add Card Modal */}
            <AddCardModal
              open={showAddCard}
              onClose={() => setShowAddCard(false)}
              onAdd={(m) => {
                addMethod({
                  userId: m.userId,
                  provider: m.provider,
                  providerId: m.providerId,
                  last4: m.last4,
                  brand: m.brand,
                  expMonth: m.expMonth,
                  expYear: m.expYear,
                  isDefault: true,
                });
              }}
            />
          </div>
        </main>
      </div>
    </div>
  );
}