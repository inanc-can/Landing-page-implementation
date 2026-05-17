import { useState } from 'react';
import { Link } from 'react-router';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { Slider } from './ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Leaf, Store, ShoppingCart, Upload, ArrowLeft, Shield, CheckCircle, ChevronRight, Check, MapPin } from 'lucide-react';
import { LocationMap } from './LocationMap';

type UserRole = 'seller' | 'buyer' | null;

export function SignUpPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [pickupRadius, setPickupRadius] = useState([5]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<'free' | 'premium'>('premium');

  // Seller location state (default: Munich city center)
  const [latitude, setLatitude] = useState(48.1351);
  const [longitude, setLongitude] = useState(11.5820);

  const categories = [
    'FRUIT',
    'VEGETABLES',
    'MEAT',
    'FISH',
    'OTHER'
  ];

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleRoleSelection = (role: 'seller' | 'buyer') => {
    setSelectedRole(role);
    setCurrentStep(1);
  };

  const getSellerSteps = () => ['Role', 'Business Info', 'Stand Location', 'Verification', 'Complete'];
  const getBuyerSteps = () => ['Role', 'Business Info', 'Preferences', 'Subscription', 'Complete'];

  const steps = selectedRole === 'seller' ? getSellerSteps() : getBuyerSteps();

  const renderStepIndicator = () => (
    <div className="mb-8">
      <div className="flex items-center justify-center max-w-3xl mx-auto px-4">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center">
            <div className="flex flex-col items-center flex-shrink-0">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                  index < currentStep
                    ? 'bg-primary border-primary text-primary-foreground'
                    : index === currentStep
                    ? 'border-primary text-primary bg-background'
                    : 'border-muted-foreground/30 text-muted-foreground bg-background'
                }`}
              >
                {index < currentStep ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <span className="text-sm font-medium">{index + 1}</span>
                )}
              </div>
              <span className="text-xs mt-2 text-muted-foreground hidden sm:block whitespace-nowrap text-center max-w-[60px]">
                {step}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`h-0.5 transition-all mx-4 sm:mx-6 flex-shrink-0`}
                style={{
                  width: '60px',
                  backgroundColor: index < currentStep ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground) / 0.3)'
                }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderRoleSelection = () => (
    <Card className="max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle>Choose Your Role</CardTitle>
        <CardDescription>
          Select your account type to get started. This determines your access and features.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <button
          onClick={() => handleRoleSelection('seller')}
          className="w-full p-6 border-2 rounded-lg hover:border-primary hover:bg-accent transition-all text-left group"
        >
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all">
              <Store className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-1">Wholesaler / Seller</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Convert your daily surplus into revenue before market close
              </p>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                  List surplus produce with real-time updates
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                  Reach verified gastronomy buyers instantly
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                  Same-day pickup coordination
                </li>
              </ul>
            </div>
            <ChevronRight className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-all" />
          </div>
        </button>

        <button
          onClick={() => handleRoleSelection('buyer')}
          className="w-full p-6 border-2 rounded-lg hover:border-primary hover:bg-accent transition-all text-left group"
        >
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all">
              <ShoppingCart className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-1">Gastronomy / Buyer</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Access below-wholesale prices on quality produce
              </p>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                  Get instant notifications for new listings
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                  Save up to 70% vs. regular wholesale prices
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                  Track your food waste reduction impact
                </li>
              </ul>
            </div>
            <ChevronRight className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-all" />
          </div>
        </button>
      </CardContent>
    </Card>
  );

  const renderSellerBusinessInfo = () => (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Store className="h-5 w-5 text-primary" />
          Business Information
        </CardTitle>
        <CardDescription>
          Tell us about your wholesale business
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="seller-display-name">
              Display Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="seller-display-name"
              placeholder="e.g., Ferretti Produce"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="seller-email">
              Email <span className="text-destructive">*</span>
            </Label>
            <Input
              id="seller-email"
              type="email"
              placeholder="contact@business.com"
              required
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="seller-business-name">
              Business Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="seller-business-name"
              placeholder="e.g., Ferretti Großhandel GmbH"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="seller-phone">
              Phone <span className="text-destructive">*</span>
            </Label>
            <Input
              id="seller-phone"
              type="tel"
              placeholder="+49 89 123456"
              required
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="seller-trade-registration">
              Trade Registration No. <span className="text-destructive">*</span>
            </Label>
            <Input
              id="seller-trade-registration"
              placeholder="e.g., HRB 123456"
              required
            />
            <p className="text-xs text-muted-foreground">
              Your Gewerbeschein / trade registration number
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="seller-password">
              Password <span className="text-destructive">*</span>
            </Label>
            <Input
              id="seller-password"
              type="password"
              placeholder="Create a strong password"
              required
            />
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(0)}
            className="flex-1"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button
            onClick={() => setCurrentStep(2)}
            className="flex-1"
          >
            Continue
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderSellerStandLocation = () => (
    <Card className="max-w-2xl mx-auto">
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
            <Label htmlFor="seller-street">
              Street Address <span className="text-destructive">*</span>
            </Label>
            <Input
              id="seller-street"
              placeholder="e.g., Thalkirchner Str. 90"
              required
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="seller-postal">
                Postal Code <span className="text-destructive">*</span>
              </Label>
              <Input
                id="seller-postal"
                placeholder="e.g., 80337"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="seller-city">
                City <span className="text-destructive">*</span>
              </Label>
              <Input
                id="seller-city"
                placeholder="e.g., München"
                required
              />
            </div>
          </div>

            <div className="space-y-2">
            <Label htmlFor="seller-street">
              Comment <span className="text-destructive">*</span>
            </Label>
            <Input
              id="seller-comment"
              placeholder="e.g., Stand 12, near the flower stall"
              required
            />
          </div>
        </div>


        <div className="flex gap-3 pt-4">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(1)}
            className="flex-1"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button
            onClick={() => setCurrentStep(3)}
            className="flex-1"
          >
            Continue
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderSellerVerification = () => (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Business Verification</CardTitle>
        <CardDescription>
          Upload your business registration documents
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="seller-gewerbeschein">
            Gewerbeschein Upload <span className="text-destructive">*</span>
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
          <p className="text-xs text-muted-foreground flex items-start gap-2">
            <Shield className="h-4 w-4 flex-shrink-0 mt-0.5 text-[#fe6b00]" />
            Your Gewerbeschein will be verified within 1 business day. Listings go live after verification.
          </p>
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(2)}
            className="flex-1"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button
            onClick={() => setCurrentStep(4)}
            className="flex-1"
          >
            Create Account
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderBuyerBusinessInfo = () => (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShoppingCart className="h-5 w-5 text-primary" />
          Business Information
        </CardTitle>
        <CardDescription>
          Tell us about your gastronomy business
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="buyer-display-name">
              Display Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="buyer-display-name"
              placeholder="e.g., Café Schwabing"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="buyer-email">
              Email <span className="text-destructive">*</span>
            </Label>
            <Input
              id="buyer-email"
              type="email"
              placeholder="contact@business.com"
              required
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="buyer-phone">
              Phone <span className="text-destructive">*</span>
            </Label>
            <Input
              id="buyer-phone"
              type="tel"
              placeholder="+49 89 123456"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="buyer-password">
              Password <span className="text-destructive">*</span>
            </Label>
            <Input
              id="buyer-password"
              type="password"
              placeholder="Create a strong password"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="buyer-trade-registration">
            Trade Registration No. <span className="text-destructive">*</span>
          </Label>
          <Input
            id="buyer-trade-registration"
            placeholder="e.g., HRB 123456"
            required
          />
          <p className="text-xs text-muted-foreground">
            Your Gewerbeschein number - validated against public trade registry
          </p>
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(0)}
            className="flex-1"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button
            onClick={() => setCurrentStep(2)}
            className="flex-1"
          >
            Continue
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderBuyerPreferences = () => (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Search Preferences</CardTitle>
        <CardDescription>
          Customize your notifications and search filters
        </CardDescription>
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
          <Label htmlFor="buyer-keywords">Preferred Keywords (Optional)</Label>
          <Input
            id="buyer-keywords"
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
          <Checkbox id="buyer-notifications" defaultChecked />
          <label
            htmlFor="buyer-notifications"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
          >
            Enable push notifications for new listings
          </label>
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(1)}
            className="flex-1"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button
            onClick={() => setCurrentStep(3)}
            className="flex-1"
          >
            Continue
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderBuyerSubscription = () => (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Choose Your Plan</CardTitle>
        <CardDescription>
          Select the subscription tier that works best for you
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Card
            className={`cursor-pointer hover:border-primary transition-all ${
              selectedPlan === 'free' ? 'border-primary border-2 ring-2 ring-primary/20' : ''
            }`}
            onClick={() => setSelectedPlan('free')}
          >
            <CardContent className="pt-6 relative">
              {selectedPlan === 'free' && (
                <div className="absolute top-2 right-2">
                  <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center">
                    <Check className="h-4 w-4 text-primary-foreground" />
                  </div>
                </div>
              )}
              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold mb-1">FREE Plan</h4>
                  <div className="text-3xl font-bold">€0<span className="text-base text-muted-foreground font-normal">/month</span></div>
                </div>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>5% transaction fee</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Full access to listings</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Basic waste tracking</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card
            className={`cursor-pointer hover:border-primary transition-all relative ${
              selectedPlan === 'premium' ? 'border-primary border-2 ring-2 ring-primary/20' : 'border-primary border-2'
            }`}
            onClick={() => setSelectedPlan('premium')}
          >
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10">
              <Badge className="bg-[#fe6b00] hover:bg-[#fe6b00]">Recommended</Badge>
            </div>
            <CardContent className="pt-6 relative">
              {selectedPlan === 'premium' && (
                <div className="absolute top-2 right-2">
                  <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center">
                    <Check className="h-4 w-4 text-primary-foreground" />
                  </div>
                </div>
              )}
              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold mb-1">PREMIUM Plan</h4>
                  <div className="text-3xl font-bold">€X.XX<span className="text-base text-muted-foreground font-normal">/month</span></div>
                </div>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="font-medium">0% transaction fees</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Priority notifications</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Advanced analytics</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(2)}
            className="flex-1"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button
            onClick={() => setCurrentStep(4)}
            className="flex-1"
          >
            Create Account
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderComplete = () => (
    <Card className="max-w-2xl mx-auto">
      <CardContent className="pt-6 pb-6 text-center">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Account Created Successfully!</h2>
        <p className="text-muted-foreground mb-6">
          {selectedRole === 'seller'
            ? 'Your seller account is being verified. You\'ll receive an email within 1 business day once approved.'
            : 'Welcome to IsarKiste! You can now start browsing surplus produce listings.'}
        </p>
        <Button size="lg" asChild>
          <Link to={selectedRole === 'seller' ? '/seller/dashboard' : '/signin'}>
            Go to Dashboard
          </Link>
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Leaf className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold tracking-tight">IsarKiste</span>
            </Link>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              {currentStep === 0 ? 'Create your account' :
               currentStep === 4 ? 'Welcome aboard!' :
               `Step ${currentStep} of ${steps.length - 1}`}
            </h1>
            <p className="text-muted-foreground">
              {currentStep === 0
                ? 'Join Munich\'s verified B2B marketplace for surplus produce'
                : selectedRole === 'seller'
                ? 'Setting up your seller account'
                : 'Setting up your buyer account'}
            </p>
          </div>

          {/* Step Indicator */}
          {currentStep > 0 && currentStep < 4 && renderStepIndicator()}

          {/* Step Content */}
          {currentStep === 0 && renderRoleSelection()}

          {/* Seller Flow */}
          {selectedRole === 'seller' && currentStep === 1 && renderSellerBusinessInfo()}
          {selectedRole === 'seller' && currentStep === 2 && renderSellerStandLocation()}
          {selectedRole === 'seller' && currentStep === 3 && renderSellerVerification()}

          {/* Buyer Flow */}
          {selectedRole === 'buyer' && currentStep === 1 && renderBuyerBusinessInfo()}
          {selectedRole === 'buyer' && currentStep === 2 && renderBuyerPreferences()}
          {selectedRole === 'buyer' && currentStep === 3 && renderBuyerSubscription()}

          {/* Complete Step */}
          {currentStep === 4 && renderComplete()}

          {/* Trust Signals - Only show on role selection */}
          {currentStep === 0 && (
            <div className="flex flex-wrap justify-center gap-6 pt-8 border-t mt-8">
              <div className="flex items-center gap-2 text-sm">
                <div className="h-8 w-8 rounded-full bg-[#fe6b00]/10 flex items-center justify-center">
                  <Shield className="h-4 w-4 text-[#fe6b00]" />
                </div>
                <span className="text-muted-foreground">Gewerbeschein Verified</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 text-primary" />
                </div>
                <span className="text-muted-foreground">Stripe Secure Payments</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="h-8 w-8 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Leaf className="h-4 w-4 text-secondary" />
                </div>
                <span className="text-muted-foreground">GDPR Compliant</span>
              </div>
            </div>
          )}

          {/* Sign In Link - Show on all steps except complete */}
          {currentStep < 4 && currentStep > 0 && (
            <p className="text-xs text-center text-muted-foreground mt-6">
              Already have an account?{' '}
              <Link to="/signin" className="text-primary hover:underline">
                Log in
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
