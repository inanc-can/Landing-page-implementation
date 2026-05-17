import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import {
  Store,
  ShoppingCart,
  Clock,
  Shield,
  Users,
  Leaf,
  CheckCircle,
  Star,
  Timer,
  AlertCircle,
  QrCode,
  TrendingUp,
  Award,
  Zap,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Maximilian Ferretti',
    role: 'Fruit & Vegetable Wholesaler',
    location: 'Großmarkthalle München',
    rating: 5,
    quote: "Finally, a structured way to reach buyers beyond my personal WhatsApp group. I can publish a listing in seconds, and the payment is handled automatically. It's saved me from throwing away hundreds of kilos this month alone."
  },
  {
    id: 2,
    name: 'Lisa Huber',
    role: 'Café Owner',
    location: 'Schwabing',
    rating: 5,
    quote: "The filtering and seller ratings give me confidence I never had with WhatsApp groups. I've reduced my food costs by nearly 30% and found wholesalers I never knew existed. Plus, the sustainability tracking helps our café marketing."
  },
  {
    id: 3,
    name: 'Andreas Weber',
    role: 'Food Truck Operator',
    location: 'Maxvorstadt',
    rating: 5,
    quote: "Group buy is a game changer. I can now access bulk lots that were previously too large for my operation. The QR code pickup system is incredibly efficient during peak hours."
  },
  {
    id: 4,
    name: 'Maria Schmidt',
    role: 'Restaurant Owner',
    location: 'Glockenbach',
    rating: 5,
    quote: "We've integrated IsarKiste into our weekly procurement routine. The waste tracking feature helps us communicate our sustainability commitment to customers. Real impact, real savings."
  }
];

function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by Munich's Food Community</h2>
        </div>

        <div className="max-w-3xl mx-auto relative">
          <Card className="border-l-4 border-l-[#fe6b00] min-h-[280px]">
            <CardHeader>
              <div className="flex items-center gap-1 mb-3">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-[#fe6b00] text-[#fe6b00]" />
                ))}
              </div>
              <CardTitle className="text-xl">{currentTestimonial.name}</CardTitle>
              <CardDescription>
                {currentTestimonial.role}, {currentTestimonial.location}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-base text-muted-foreground leading-relaxed italic">
                "{currentTestimonial.quote}"
              </p>
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={goToPrevious}
              className="rounded-full"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            {/* Dots Indicator */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? 'w-8 bg-primary'
                      : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={goToNext}
              className="rounded-full"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}


export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Leaf className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold tracking-tight">IsarKiste</span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#sellers" className="hover:text-primary transition-colors font-medium">For Sellers</a>
            <a href="#buyers" className="hover:text-primary transition-colors font-medium">For Buyers</a>
            <a href="#pricing" className="hover:text-primary transition-colors font-medium">Pricing</a>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/signin">Log In</Link>
            </Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90" asChild>
              <Link to="/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjB3aG9sZXNhbGUlMjBtYXJrZXR8ZW58MXx8fHwxNzc4ODQyMTM2fDA&ixlib=rb-4.1.0&q=80&w=1920"
            alt="Fresh produce at wholesale market"
            className="w-full h-full object-cover"
          />
          {/* Dark overlay for high contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/85 to-slate-900/90"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium text-white">
              <Zap className="h-4 w-4" />
              Verified B2B Marketplace for Surplus Produce
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white drop-shadow-lg">
              Fresh Surplus.<br />Real Savings.<br />Zero Waste.
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto drop-shadow-md">
              Connect wholesalers with gastronomy businesses. Turn daily surplus into revenue before 13:00. Eliminate WhatsApp chaos. Prevent food waste.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="text-base px-8 bg-primary hover:bg-primary/90 shadow-lg" asChild>
                <Link to="/signup">
                  <Store className="mr-2 h-5 w-5" />
                  I'm a Seller
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 shadow-lg" asChild>
                <Link to="/signup">
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  I'm a Buyer
                </Link>
              </Button>
            </div>

            {/* Trust Signals */}
            <div className="flex flex-wrap justify-center gap-6 pt-8 border-t border-white/20 mt-12">
              <div className="flex items-center gap-2 text-sm">
                <div className="h-8 w-8 rounded-full bg-[#fe6b00]/20 backdrop-blur-sm flex items-center justify-center">
                  <Shield className="h-4 w-4 text-[#fe6b00]" />
                </div>
                <span className="font-medium text-white">Gewerbeschein Verified</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="h-8 w-8 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 text-primary" />
                </div>
                <span className="font-medium text-white">Stripe Secure Payments</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="h-8 w-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Leaf className="h-4 w-4 text-white" />
                </div>
                <span className="font-medium text-white">GDPR Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Efficiency Engine */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">The Efficiency Engine</h2>
            <div className="w-24 h-1 bg-primary"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* For Wholesalers */}
            <Card className="lg:col-span-1 border-2">
              <CardHeader>
                <Badge variant="secondary" className="w-fit mb-3">FOR WHOLESALERS</Badge>
                <CardTitle className="text-2xl">Eliminate Disposal Fees.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Turn surplus inventory into recovered revenue. Our high-speed B2B platform connects your overstock directly to Munich's culinary network before expiry.
                </p>
              </CardContent>
            </Card>

            {/* Produce Image */}
            <Card className="relative lg:col-span-1 overflow-hidden border-0 bg-muted/30">
              <div className="aspect-square relative">
                <img
                  src="https://images.unsplash.com/photo-1579113800032-c38bd7635818?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjB3aG9sZXNhbGUlMjBtYXJrZXR8ZW58MXx8fHwxNzc4ODQyMTM2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Fresh vegetables"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-[#f59e0b] hover:bg-[#f59e0b]/90 text-white font-bold px-4 py-2 text-base">
                    40-70% DISCOUNT
                  </Badge>
                </div>
              </div>
            </Card>

            {/* For Buyers */}
            <Card className="lg:col-span-1 border-2">
              <CardHeader>
                <Badge variant="secondary" className="w-fit mb-3">FOR BUYERS</Badge>
                <CardTitle className="text-2xl">Premium Quality. Wholesale Savings.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Access wholesale-grade produce at below-market prices. Smart filtering, verified sellers, and group buying make premium ingredients affordable for every gastronomy business.
                </p>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card className="border-2 border-primary bg-primary/5">
              <CardContent className="pt-6 text-center">
                <div className="text-5xl md:text-6xl font-bold text-primary mb-2">2.4t</div>
                <div className="text-sm uppercase tracking-wider text-muted-foreground font-medium">
                  FOOD RESCUED MONTHLY
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary bg-primary/5 lg:col-span-2">
              <CardContent className="pt-6 text-center">
                <div className="text-5xl md:text-6xl font-bold text-primary mb-2">100+</div>
                <div className="text-sm uppercase tracking-wider text-muted-foreground font-medium">
                  ACTIVE MUNICH PARTNERS
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Seller Value Prop */}
            <div id="sellers" className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Store className="h-4 w-4" />
                For Wholesalers
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Convert surplus before market close</h2>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Timer className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">90-Second Listings</h3>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-[#fe6b00]/10 flex items-center justify-center flex-shrink-0">
                    <Award className="h-5 w-5 text-[#fe6b00]" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Verified Buyer Network</h3>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <QrCode className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">QR Code Handover</h3>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Leaf className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Track Food Waste Prevented</h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Buyer Value Prop */}
            <div id="buyers" className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <ShoppingCart className="h-4 w-4" />
                For Gastronomy
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Discover verified deals, not chat noise</h2>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-[#f59e0b]/10 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="h-5 w-5 text-[#f59e0b]" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Below-Wholesale Prices</h3>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Smart Filters</h3>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-[#fe6b00]/10 flex items-center justify-center flex-shrink-0">
                    <Star className="h-5 w-5 text-[#fe6b00]" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Seller Ratings & Trust</h3>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Group Buy</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsCarousel />

      {/* Pricing */}
      <section id="pricing" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Transparent Pricing</h2>
            <p className="text-lg text-muted-foreground">No hidden fees. Cancel anytime.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="relative">
              <CardHeader>
                <CardTitle className="text-xl">Free Tier</CardTitle>
                <CardDescription>Try it risk-free</CardDescription>
                <div className="mt-4">
                  <span className="text-5xl font-bold">€0</span>
                  <span className="text-muted-foreground ml-2">/month</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Full access to all listings</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Smart filtering & search</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Group buy participation</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Basic waste tracking</span>
                </div>
                <div className="pt-4 pb-2 border-t">
                  <p className="text-sm text-muted-foreground">+ 5% transaction fee per purchase</p>
                </div>
                <Button variant="outline" className="w-full" asChild>
                  <Link to="/signup">Start Free</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="relative border-primary border-2 shadow-lg">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="px-4 py-1 bg-[#fe6b00] hover:bg-[#fe6b00]/90 border-0">Best Value</Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">Subscriber</CardTitle>
                <CardDescription>For regular buyers</CardDescription>
                <div className="mt-4">
                  <span className="text-5xl font-bold">€X.XX</span>
                  <span className="text-muted-foreground ml-2">/month</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm font-medium">Everything in Free tier</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm font-medium">0% transaction fees</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Priority push notifications</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Advanced waste analytics</span>
                </div>
                <div className="pt-4 pb-2 border-t">
                  <p className="text-sm text-muted-foreground">Pays for itself after ~2 purchases/week</p>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90" asChild>
                  <Link to="/signup">Subscribe Now</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-8">
            Sellers: Commission-based model. <a href="#" className="text-primary hover:underline">Contact us</a> for details.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Common Questions</h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-4">
              <AccordionItem value="item-1" className="border rounded-lg px-6 bg-background">
                <AccordionTrigger className="hover:no-underline">Who can use IsarKiste?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  IsarKiste is exclusively for verified B2B businesses. Sellers must be registered food wholesalers with a valid Gewerbeschein. Buyers must be gastronomy businesses (restaurants, cafés, caterers, food trucks) with proof of registration.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border rounded-lg px-6 bg-background">
                <AccordionTrigger className="hover:no-underline">How does the 90-second listing work?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Sellers fill a simple form: product name, category, quality grade (A/B), quantity, price per kg, 1-2 photos, and pickup window. Stand location is auto-populated. The platform handles buyer matching and payment processing automatically.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border rounded-lg px-6 bg-background">
                <AccordionTrigger className="hover:no-underline">What is the QR code handover system?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  After payment, the buyer receives a unique QR code in their app. At pickup, the seller scans this code to confirm the handover. This triggers three actions: payment release to the seller, order status update to COMPLETED, and waste tracking increment (+kg for both users).
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border rounded-lg px-6 bg-background">
                <AccordionTrigger className="hover:no-underline">What happens if a listing doesn't match?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  IsarKiste provides formal dispute resolution. If the quantity, quality, or condition doesn't match the listing, buyers submit a dispute with photos and description. Verified disputes result in partial or full Stripe refunds within one business day. Sellers are notified to maintain quality standards.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="border rounded-lg px-6 bg-background">
                <AccordionTrigger className="hover:no-underline">How does Group Buy work?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  When a lot exceeds a configured threshold (e.g., 20kg) and has 2+ hours remaining in the pickup window, it's flagged for Group Buy. Multiple verified buyers can reserve portions of the same listing. Each pays only for their quantity and picks up their share at the seller's stand.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="border rounded-lg px-6 bg-background">
                <AccordionTrigger className="hover:no-underline">Is my data secure?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                  Yes. IsarKiste is fully GDPR compliant. Business verification documents are encrypted and stored according to data protection regulations. Payment data is processed by Stripe and never stored on our servers. You can export or delete your data anytime.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold">
              Turn Surplus into Revenue.<br />Today.
            </h2>
            <p className="text-lg md:text-xl opacity-90">
              Join Munich's verified B2B marketplace. Stop the chaos. Start preventing waste.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" variant="secondary" className="text-base px-8 font-semibold" asChild>
                <Link to="/signup">
                  <Store className="mr-2 h-5 w-5" />
                  Sign Up as Seller
                </Link>
              </Button>
              <Button size="lg"  className="text-base px-8 font-semibold border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                <Link to="/signup">
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Sign Up as Buyer
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <Leaf className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">IsarKiste</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Verified B2B marketplace connecting Munich wholesalers with gastronomy businesses.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#sellers" className="text-muted-foreground hover:text-foreground transition-colors">For Sellers</a></li>
                <li><a href="#buyers" className="text-muted-foreground hover:text-foreground transition-colors">For Buyers</a></li>
                <li><a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</a></li>
              </ul>
            </div>

         
   
          </div>

          <div className="border-t mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© 2026 IsarKiste. SEBA Master — Web Application Engineering</p>
            <p>Built for sustainable food systems in Munich</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
