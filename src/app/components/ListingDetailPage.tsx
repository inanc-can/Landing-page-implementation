import { useState } from 'react';
import { Star, MapPin, Clock, Package, Shield, ChevronLeft, ChevronRight, Minus, Plus, Check, Users, Leaf } from 'lucide-react';

const mockListing = {
  id: '1',
  name: 'Organic Tomatoes',
  images: [
    'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=1200',
    'https://images.unsplash.com/photo-1579113800032-c38bd7635818?w=1200',
    'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1200',
  ],
  quality: 'A',
  category: 'Vegetables',
  pricePerKg: 2.50,
  standardWholesalePrice: 3.20,
  quantityAvailable: 45,
  unit: 'kg',
  description: 'Premium organic vine-ripened tomatoes, freshly harvested. Perfect for salads, sauces, and cooking. These tomatoes are grown using sustainable farming practices without pesticides.',
  seller: {
    name: 'BioFarm Schmidt',
    verified: true,
    rating: 4.8,
    reviewCount: 127,
    memberSince: '2023',
  },
  pickupWindow: {
    start: new Date('2026-05-16T14:00:00'),
    end: new Date('2026-05-16T18:00:00'),
  },
  standLocation: 'Stand A-12, Hall 2',
  location: { lat: 48.1451, lng: 11.5754 },
  isGroupBuy: true,
  groupBuyInfo: {
    totalCommitted: 28,
    commitments: [
      { buyerName: 'Maria K.', quantity: 5, time: '2 hours ago' },
      { buyerName: 'Hans M.', quantity: 10, time: '4 hours ago' },
      { buyerName: 'Lisa W.', quantity: 8, time: '6 hours ago' },
      { buyerName: 'Peter S.', quantity: 5, time: '1 day ago' },
    ],
  },
  isSubscriber: true,
};

export function ListingDetailPage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const savingsPercentage = Math.round(
    ((mockListing.standardWholesalePrice - mockListing.pricePerKg) / mockListing.standardWholesalePrice) * 100
  );

  const totalPrice = (quantity * mockListing.pricePerKg).toFixed(2);
  const remainingQuantity = mockListing.quantityAvailable - (mockListing.groupBuyInfo?.totalCommitted || 0);

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? mockListing.images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === mockListing.images.length - 1 ? 0 : prev + 1));
  };

  const incrementQuantity = () => {
    if (quantity < remainingQuantity) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const formatDateTime = (date: Date) => {
    return date.toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-[var(--surface)]">
      {/* Header */}
      <header className="bg-[var(--surface-container-lowest)] border-b border-[var(--outline-variant)] sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <a href="/buyer/browse" className="inline-flex items-center gap-2 text-[var(--on-surface)] hover:text-[var(--primary)] transition-colors">
            <ChevronLeft className="w-5 h-5" />
            <span className="font-medium">Back to Listings</span>
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Image Carousel */}
        <div className="relative h-96 bg-[var(--surface-container)] rounded-lg overflow-hidden mb-8">
          <img
            src={mockListing.images[currentImageIndex]}
            alt={mockListing.name}
            className="w-full h-full object-cover"
          />

          {/* Navigation Arrows */}
          <button
            onClick={handlePrevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-[var(--surface-container-lowest)]/90 hover:bg-[var(--surface-container-lowest)] p-2 rounded-md border border-[var(--outline-variant)] shadow-lg transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-gray-900" />
          </button>
          <button
            onClick={handleNextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-[var(--surface-container-lowest)]/90 hover:bg-[var(--surface-container-lowest)] p-2 rounded-md border border-[var(--outline-variant)] shadow-lg transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-gray-900" />
          </button>

          {/* Image Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {mockListing.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Product Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title and Badges */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className={`px-3 py-1 rounded-md text-sm font-bold border-2 bg-[var(--primary-fixed)] text-[var(--on-primary-fixed)] border-[var(--primary-fixed-dim)]`}>
                  Grade {mockListing.quality}
                </span>
                <span className="px-3 py-1 rounded-md text-sm font-medium bg-[var(--surface-container)] text-[var(--on-surface)] border border-[var(--outline-variant)]">
                  {mockListing.category}
                </span>
                <span className="px-3 py-1 rounded-md text-sm font-bold bg-[var(--secondary-fixed)] text-[var(--on-secondary-fixed)] border border-[var(--secondary-fixed-dim)]">
                  Save {savingsPercentage}%
                </span>
              </div>
              <h1 className="text-4xl font-bold text-[var(--on-surface)] mb-3" style={{ fontFamily: 'Space Grotesk', fontWeight: '700' }}>{mockListing.name}</h1>
              <p className="text-base text-[var(--on-surface-variant)] leading-relaxed" style={{ fontFamily: 'Work Sans' }}>{mockListing.description}</p>
            </div>

            {/* Seller Info */}
            <div className="bg-[var(--surface-container-lowest)] rounded-lg p-6 border border-[var(--outline-variant)]">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-[var(--primary)] rounded-lg flex items-center justify-center text-[var(--on-primary)] text-xl font-bold">
                    {mockListing.seller.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-semibold text-[var(--on-surface)]">{mockListing.seller.name}</h3>
                      {mockListing.seller.verified && (
                          <div className="flex items-center gap-1 bg-[var(--primary-fixed)] text-[var(--on-primary-fixed)] px-2 py-0.5 rounded-md">
                          <Shield className="w-3.5 h-3.5" />
                          <span className="text-xs font-medium">Verified</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold text-[var(--on-surface)]">{mockListing.seller.rating}</span>
                          <span className="text-[var(--on-surface-variant)]">({mockListing.seller.reviewCount} reviews)</span>
                      </div>
                      <span className="text-gray-400">•</span>
                        <span className="text-[var(--on-surface-variant)]">Member since {mockListing.seller.memberSince}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pickup Details */}
            <div className="bg-[var(--surface-container-lowest)] rounded-lg p-6 border border-[var(--outline-variant)]">
              <h3 className="font-semibold text-[var(--on-surface)] mb-4" style={{ fontFamily: 'Work Sans', fontWeight: '700' }}>Pickup Information</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[var(--on-surface-variant)] mt-0.5" />
                  <div>
                      <div className="font-medium text-[var(--on-surface)]">Pickup Window</div>
                      <div className="text-sm text-[var(--on-surface-variant)]">
                      {formatDateTime(mockListing.pickupWindow.start)} - {formatDateTime(mockListing.pickupWindow.end).split(', ')[1]}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[var(--on-surface-variant)] mt-0.5" />
                  <div>
                      <div className="font-medium text-[var(--on-surface)]">{mockListing.standLocation}</div>
                      <div className="text-sm text-[var(--on-surface-variant)]">Großmarkthalle München</div>
                  </div>
                </div>
              </div>
              <div className="mt-4 h-48 bg-[var(--surface-container)] rounded-lg overflow-hidden border border-[var(--outline-variant)]">
                <iframe
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=11.57,48.14,11.58,48.15&layer=mapnik&marker=${mockListing.location.lat},${mockListing.location.lng}`}
                  className="w-full h-full border-0"
                  title="Pickup Location Map"
                />
              </div>
            </div>

            {/* Group Buy Info */}
            {mockListing.isGroupBuy && mockListing.groupBuyInfo && (
              <div className="bg-[var(--tertiary-fixed)] rounded-lg p-6 border border-[var(--tertiary-fixed-dim)]">
                <div className="flex items-center gap-2 mb-4">
                  <Users className="w-5 h-5 text-[var(--on-tertiary-fixed)]" />
                  <h3 className="font-semibold text-[var(--on-surface)]" style={{ fontFamily: 'Work Sans', fontWeight: '700' }}>Group Buy</h3>
                </div>
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-[var(--on-surface-variant)]">Total Committed</span>
                    <span className="font-semibold text-[var(--on-surface)]">
                      {mockListing.groupBuyInfo.totalCommitted} / {mockListing.quantityAvailable} {mockListing.unit}
                    </span>
                  </div>
                  <div className="w-full bg-[var(--surface-container)] rounded-full h-2 border border-[var(--outline-variant)]">
                    <div
                      className="bg-[var(--primary)] h-2 rounded-full transition-all"
                      style={{
                        width: `${(mockListing.groupBuyInfo.totalCommitted / mockListing.quantityAvailable) * 100}%`,
                      }}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium text-[var(--on-surface)] mb-2" style={{ fontFamily: 'Work Sans', fontWeight: '700' }}>Recent Commitments</div>
                  {mockListing.groupBuyInfo.commitments.map((commitment, index) => (
                    <div key={index} className="flex items-center justify-between text-sm bg-[var(--surface-container-lowest)] rounded-lg px-3 py-2 border border-[var(--outline-variant)]">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-[var(--tertiary-fixed)] rounded-lg flex items-center justify-center text-[var(--on-tertiary-fixed)] text-xs font-bold">
                          {commitment.buyerName.charAt(0)}
                        </div>
                        <span className="text-[var(--on-surface)]">{commitment.buyerName}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-[var(--on-surface)]">{commitment.quantity} {mockListing.unit}</span>
                        <span className="text-[var(--on-surface-variant)] text-xs">{commitment.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Purchase Card */}
          <div className="lg:col-span-1">
            <div className="bg-[var(--surface-container-lowest)] rounded-lg border border-[var(--outline-variant)] sticky top-24">
              <div className="p-6">
                {/* Pricing */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-4xl font-bold text-[var(--on-surface)]" style={{ fontFamily: 'Space Grotesk', fontWeight: '700' }}>€{mockListing.pricePerKg.toFixed(2)}</span>
                      <span className="text-lg text-[var(--on-surface-variant)]">/ {mockListing.unit}</span>
                  </div>
                    <div className="text-sm text-[var(--on-surface-variant)] line-through">
                    Standard: €{mockListing.standardWholesalePrice.toFixed(2)}/{mockListing.unit}
                  </div>
                </div>

                {/* Subscriber Badge */}
                {mockListing.isSubscriber && (
                  <div className="flex items-center gap-2 bg-[var(--primary-fixed)] text-[var(--on-primary-fixed)] px-3 py-2 rounded-md mb-6 border border-[var(--primary-fixed-dim)]">
                    <Check className="w-4 h-4" />
                    <span className="text-sm font-medium">No transaction fee</span>
                  </div>
                )}

                {/* Quantity Selector */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-[var(--on-surface)] mb-2 block" style={{ fontFamily: 'Work Sans', fontWeight: '700' }}>Quantity</label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={decrementQuantity}
                      disabled={quantity <= 1}
                      className="w-10 h-10 flex items-center justify-center border border-[var(--outline-variant)] rounded-md hover:bg-[var(--surface-container)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        if (!isNaN(val) && val >= 1 && val <= remainingQuantity) {
                          setQuantity(val);
                        }
                      }}
                      className="flex-1 text-center text-lg font-semibold border-2 border-[var(--outline-variant)] rounded-md py-2 focus:ring-2 focus:ring-[var(--primary)] focus:border-[var(--primary)] outline-none"
                    />
                    <button
                      onClick={incrementQuantity}
                      disabled={quantity >= remainingQuantity}
                      className="w-10 h-10 flex items-center justify-center border border-[var(--outline-variant)] rounded-md hover:bg-[var(--surface-container)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 mt-2 text-sm text-[var(--on-surface-variant)]">
                    <Package className="w-4 h-4" />
                    <span>{remainingQuantity} {mockListing.unit} available</span>
                  </div>
                </div>

                {/* Total Price */}
                <div className="bg-[var(--surface-container)] rounded-lg p-4 mb-6 border border-[var(--outline-variant)]">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--on-surface-variant)]">Total Price</span>
                    <span className="text-2xl font-bold text-[var(--on-surface)]">€{totalPrice}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <a
                  href="/order/confirmation/1"
                  className="block w-full bg-[var(--primary)] hover:bg-[var(--primary-container)] text-[var(--on-primary)] font-bold py-3 rounded-md transition-colors mb-3 text-center border-2 border-[var(--primary)]"
                >
                  Reserve & Pay
                </a>
                <p className="text-xs text-center text-[var(--on-surface-variant)]">
                  Secure payment via Stripe Checkout
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
