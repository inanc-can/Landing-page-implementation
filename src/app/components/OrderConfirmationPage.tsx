import { useState } from 'react';
import { CheckCircle, MapPin, Clock, Package, QrCode, AlertCircle, Upload, X, Star } from 'lucide-react';

type ViewMode = 'confirmation' | 'dispute' | 'refund' | 'survey';

const mockOrder = {
  id: 'ORD-2026-001234',
  product: 'Organic Tomatoes',
  quantity: 10,
  unit: 'kg',
  totalPaid: 25.00,
  seller: {
    name: 'BioFarm Schmidt',
    standLocation: 'Stand A-12, Hall 2',
  },
  pickupWindow: {
    start: new Date('2026-05-16T14:00:00'),
    end: new Date('2026-05-16T18:00:00'),
  },
  qrCode: 'QR-TOM-001-2026',
  orderDate: new Date('2026-05-15T16:30:00'),
};

export function OrderConfirmationPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('confirmation');
  const [disputeForm, setDisputeForm] = useState({
    shortfallQuantity: '',
    description: '',
    photoFile: null as File | null,
  });
  const [refundAmount, setRefundAmount] = useState(0);
  const [surveyData, setSurveyData] = useState({
    qualityRating: 0,
    sellerRating: 0,
    overallRating: 0,
    feedback: '',
  });

  const formatDateTime = (date: Date) => {
    return date.toLocaleString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setDisputeForm({ ...disputeForm, photoFile: e.target.files[0] });
    }
  };

  const handleSubmitDispute = () => {
    const shortfall = parseFloat(disputeForm.shortfallQuantity);
    const refund = (shortfall / mockOrder.quantity) * mockOrder.totalPaid;
    setRefundAmount(refund);
    setViewMode('refund');
  };

  const handleSubmitSurvey = () => {
    alert('Thank you for your feedback!');
    window.location.href = '/buyer/dashboard';
  };

  const StarRating = ({ rating, onRate }: { rating: number; onRate: (rating: number) => void }) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => onRate(star)}
            className="transition-transform hover:scale-110"
          >
            <Star
              className={`w-8 h-8 ${
                star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-3xl mx-auto px-4 py-6">
          <a href="/buyer/dashboard" className="text-blue-600 hover:text-blue-700 font-medium">
            ← Back to Dashboard
          </a>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        {/* Order Confirmation View */}
        {viewMode === 'confirmation' && (
          <div className="space-y-6">
            {/* Success Header */}
            <div className="bg-white rounded-lg border p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
              <p className="text-gray-600">Your purchase has been successfully placed.</p>
              <p className="text-sm text-gray-500 mt-2">Order ID: {mockOrder.id}</p>
            </div>

            {/* Product Summary */}
            <div className="bg-white rounded-lg border p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b">
                  <div>
                    <div className="font-semibold text-gray-900">{mockOrder.product}</div>
                    <div className="text-sm text-gray-600">from {mockOrder.seller.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-900">
                      {mockOrder.quantity} {mockOrder.unit}
                    </div>
                    <div className="text-sm text-gray-600">€{mockOrder.totalPaid.toFixed(2)}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <MapPin className="w-5 h-5 text-gray-600 mt-0.5" />
                  <div>
                    <div className="font-medium text-gray-900">Pickup Location</div>
                    <div className="text-sm text-gray-600">{mockOrder.seller.standLocation}</div>
                    <div className="text-sm text-gray-600">Großmarkthalle München</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-gray-600 mt-0.5" />
                  <div>
                    <div className="font-medium text-gray-900">Pickup Window</div>
                    <div className="text-sm text-gray-600">
                      {formatDateTime(mockOrder.pickupWindow.start)}
                    </div>
                    <div className="text-sm text-gray-600">
                      to {formatDateTime(mockOrder.pickupWindow.end).split(', ')[1]}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* QR Code */}
            <div className="bg-white rounded-lg border p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 text-center">Your Pickup QR Code</h2>
              <p className="text-sm text-gray-600 text-center mb-6">
                Show this QR code at the seller's stand to collect your order
              </p>
              <div className="flex flex-col items-center">
                <div className="w-64 h-64 bg-gray-900 rounded-lg flex items-center justify-center mb-4">
                  <QrCode className="w-48 h-48 text-white" />
                </div>
                <p className="text-lg font-mono font-semibold text-gray-900">{mockOrder.qrCode}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white rounded-lg border p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">Need Help?</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    If there's an issue with your order, let us know
                  </p>
                </div>
                <button
                  onClick={() => setViewMode('dispute')}
                  className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium transition-colors"
                >
                  <AlertCircle className="w-5 h-5" />
                  Report an Issue
                </button>
              </div>
            </div>

            {/* Survey Prompt */}
            <div className="bg-blue-50 rounded-lg border border-blue-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">Share Your Experience</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Help us improve by completing a quick survey
                  </p>
                </div>
                <button
                  onClick={() => setViewMode('survey')}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Take Survey
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Dispute Form View */}
        {viewMode === 'dispute' && (
          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Report an Issue</h2>
              <button
                onClick={() => setViewMode('confirmation')}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="text-sm text-gray-600">Order ID</div>
              <div className="font-mono font-semibold text-gray-900">{mockOrder.id}</div>
              <div className="text-sm text-gray-600 mt-2">Product: {mockOrder.product}</div>
            </div>

            <form className="space-y-6">
              {/* Shortfall Quantity */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Shortfall Quantity *
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max={mockOrder.quantity}
                    value={disputeForm.shortfallQuantity}
                    onChange={(e) =>
                      setDisputeForm({ ...disputeForm, shortfallQuantity: e.target.value })
                    }
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="0.0"
                  />
                  <span className="text-gray-600">{mockOrder.unit}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  How much less did you receive? (Max: {mockOrder.quantity} {mockOrder.unit})
                </p>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Description *
                </label>
                <textarea
                  value={disputeForm.description}
                  onChange={(e) =>
                    setDisputeForm({ ...disputeForm, description: e.target.value })
                  }
                  rows={5}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
                  placeholder="Please describe the issue in detail..."
                />
              </div>

              {/* Photo Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Photo Evidence (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  {disputeForm.photoFile ? (
                    <div className="space-y-2">
                      <CheckCircle className="w-8 h-8 text-green-600 mx-auto" />
                      <p className="text-sm text-gray-900 font-medium">
                        {disputeForm.photoFile.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => setDisputeForm({ ...disputeForm, photoFile: null })}
                        className="text-sm text-red-600 hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div>
                      <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <label className="cursor-pointer">
                        <span className="text-blue-600 hover:text-blue-700 font-medium">
                          Click to upload
                        </span>
                        <span className="text-gray-600"> or drag and drop</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </label>
                      <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 10MB</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Submit */}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setViewMode('confirmation')}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmitDispute}
                  disabled={!disputeForm.shortfallQuantity || !disputeForm.description}
                  className="flex-1 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit Dispute
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Refund Confirmation View */}
        {viewMode === 'refund' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg border p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Refund Approved</h1>
              <p className="text-gray-600">
                Your dispute has been reviewed and approved
              </p>
            </div>

            <div className="bg-white rounded-lg border p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Refund Details</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b">
                  <span className="text-gray-600">Original Amount</span>
                  <span className="font-semibold text-gray-900">€{mockOrder.totalPaid.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b">
                  <span className="text-gray-600">Refund Amount</span>
                  <span className="text-2xl font-bold text-green-600">€{refundAmount.toFixed(2)}</span>
                </div>
                <div className="bg-blue-50 rounded-lg p-4 mt-4">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <div className="font-medium text-gray-900">Processing Time</div>
                      <div className="text-sm text-gray-600 mt-1">
                        Your refund will be processed within 3-5 business days and credited to your original payment method.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => (window.location.href = '/buyer/dashboard')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        )}

        {/* Survey View */}
        {viewMode === 'survey' && (
          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Share Your Experience</h2>
              <button
                onClick={() => setViewMode('confirmation')}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <p className="text-gray-600 mb-8">
              Your feedback helps us improve the marketplace for everyone. This should only take a minute!
            </p>

            <form className="space-y-8">
              {/* Question 1 - Product Quality */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  1. How would you rate the quality of the product?
                </label>
                <StarRating
                  rating={surveyData.qualityRating}
                  onRate={(rating) => setSurveyData({ ...surveyData, qualityRating: rating })}
                />
              </div>

              {/* Question 2 - Seller Experience */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  2. How was your experience with the seller?
                </label>
                <StarRating
                  rating={surveyData.sellerRating}
                  onRate={(rating) => setSurveyData({ ...surveyData, sellerRating: rating })}
                />
              </div>

              {/* Question 3 - Overall */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  3. How would you rate your overall experience?
                </label>
                <StarRating
                  rating={surveyData.overallRating}
                  onRate={(rating) => setSurveyData({ ...surveyData, overallRating: rating })}
                />
              </div>

              {/* Open Feedback */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Additional Comments (Optional)
                </label>
                <textarea
                  value={surveyData.feedback}
                  onChange={(e) => setSurveyData({ ...surveyData, feedback: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
                  placeholder="Tell us more about your experience..."
                />
              </div>

              {/* Submit */}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setViewMode('confirmation')}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Skip for Now
                </button>
                <button
                  type="button"
                  onClick={handleSubmitSurvey}
                  disabled={!surveyData.qualityRating || !surveyData.sellerRating || !surveyData.overallRating}
                  className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit Survey
                </button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
