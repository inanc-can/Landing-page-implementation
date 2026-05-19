import { useState } from 'react';
import { Link } from 'react-router';
import { Leaf, User, LogOut, Settings, LayoutDashboard, Package, Bell, Save, ArrowLeft, MapPin, Upload, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { LocationMap } from './LocationMap';

export function SellerSettingsPage() {
  const [activeSection, setActiveSection] = useState('settings');

  // Business Information
  const [displayName, setDisplayName] = useState('Ferretti Produce');
  const [email, setEmail] = useState('contact@ferretti.com');
  const [businessName, setBusinessName] = useState('Ferretti Großhandel GmbH');
  const [phone, setPhone] = useState('+49 89 123456');
  const [tradeRegistration, setTradeRegistration] = useState('HRB 123456');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Stand Location
  const [market, setMarket] = useState('grossmarkthalle-sendling');
  const [standNumber, setStandNumber] = useState('Stand 47, Halle B');
  const [streetAddress, setStreetAddress] = useState('Thalkirchner Str. 90');
  const [postalCode, setPostalCode] = useState('80337');
  const [city, setCity] = useState('München');
  const [latitude, setLatitude] = useState(48.1351);
  const [longitude, setLongitude] = useState(11.5820);

  // Notification Settings
  const [pushNotifications, setPushNotifications] = useState(true);

  const handleSave = () => {
    // TODO: Implement save functionality
    alert('Settings saved successfully!');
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
      <aside className="w-64 bg-background border-r flex-shrink-0">
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="h-16 flex items-center justify-between px-4 border-b">
            <Link to="/seller/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Leaf className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight">IsarKiste</span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <div className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = item.id === 'settings';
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
                <p className="text-sm font-medium truncate">{displayName}</p>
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

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        {/* Header */}
        <header className="h-16 border-b bg-background sticky top-0 z-30 flex items-center px-4 lg:px-6">
          <div className="flex items-center justify-between w-full">
            <div>
              <h1 className="text-xl font-bold">Settings</h1>
              <p className="text-sm text-muted-foreground hidden sm:block">
                Manage your seller account preferences
              </p>
            </div>
            <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 min-h-0 overflow-y-auto">
          <div className="p-4 lg:p-6 max-w-4xl mx-auto space-y-6">
            {/* Business Information */}
            <Card>
              <CardHeader>
                <CardTitle>Business Information</CardTitle>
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
                      placeholder="e.g., Ferretti Produce"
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
                    <Label htmlFor="business-name">
                      Business Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="business-name"
                      readOnly
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g., Ferretti Großhandel GmbH"
                    />
                  </div>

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
                </div>

                <div className="space-y-2">
                  <Label htmlFor="trade-registration">
                    Trade Registration No. <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="trade-registration"
                    value={tradeRegistration}
                    readOnly
                    onChange={(e) => setTradeRegistration(e.target.value)}
                    placeholder="e.g., HRB 123456"
                  />
                  <p className="text-xs text-muted-foreground">
                    Your Gewerbeschein / trade registration number
                  </p>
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

            {/* Stand Location */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Stand Location
                </CardTitle>
                <CardDescription>
                  Where can buyers find you at the market?
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                    Address Details
                  </h3>

                  <div className="space-y-2">
                    <Label htmlFor="street">
                      Street Address <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="street"
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      placeholder="e.g., Thalkirchner Str. 90"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="postal">
                        Postal Code <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="postal"
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="e.g., 80337"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="city">
                        City <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g., München"
                      />
                    </div>
                  </div>
                </div>

                  <div className="space-y-2">
            <Label htmlFor="seller-street">
              Comment <span className="text-destructive">*</span>
            </Label>
            <Input
              id="seller-comment"
              placeholder="e.g., Stand 12, near the flower stall"
            />
          </div>

              </CardContent>
            </Card>

            {/* Business Verification */}
            <Card>
              <CardHeader>
                <CardTitle>Business Verification</CardTitle>
                <CardDescription>
                  Manage your business registration documents
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="gewerbeschein">
                    Gewerbeschein Document
                  </Label>
                  <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                    <Upload className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground mb-1">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PDF, JPG, or PNG (max. 10MB)
                    </p>
                  </div>
                  <div className="flex items-start gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <Shield className="h-4 w-4 flex-shrink-0 mt-0.5 text-green-600" />
                    <p className="text-xs text-green-900">
                      Your business is currently verified. Upload a new document only if your registration details have changed.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payouts (Stripe Connect) */}
            <Card>
              <CardHeader>
                <CardTitle>Payouts</CardTitle>
                <CardDescription>Configure how you receive seller payouts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                      <span className="text-purple-600 font-bold text-sm">S</span>
                    </div>
                    <div>
                      <p className="font-medium">Stripe Connect</p>
                      <p className="text-sm text-muted-foreground">Connected • Payouts enabled</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/seller/payouts">Manage</Link>
                  </Button>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="iban">Bank Account (IBAN)</Label>
                  <Input
                    id="iban"
                    placeholder="DE89 3704 0044 0532 0130 00"
                    defaultValue="DE89 3704 0044 0532 0130 00"
                  />
                  <p className="text-xs text-muted-foreground">
                    Payouts are processed weekly on Fridays
                  </p>
                </div>

                <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-green-900">Payouts are active</span>
                  </div>
                  <span className="text-sm font-medium text-green-700">€2,450.00 pending</span>
                </div>
              </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>
                  Choose how you want to receive updates
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Push Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive push notifications for new purchases and pickups</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={pushNotifications}
                    onChange={(e) => setPushNotifications(e.target.checked)}
                    className="h-4 w-4"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-end">
              <Button variant="outline" asChild>
                <Link to="/seller/dashboard">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Cancel
                </Link>
              </Button>
              <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
