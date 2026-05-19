/**
 * IsarKiste Data Model
 * Based on the Corrected Class Diagram
 */

// ============================================================================
// ENUMERATIONS
// ============================================================================

export enum SubscriptionPlan {
  FREE = 'FREE',
  PREMIUM = 'PREMIUM'
}

export enum SubscriptionStatus {
  TRIAL = 'TRIAL',
  ACTIVE = 'ACTIVE',
  PAST_DUE = 'PAST_DUE',
  CANCELLED = 'CANCELLED',
  EXPIRED = 'EXPIRED'
}

export enum ProductCategory {
  FRUIT = 'FRUIT',
  VEGETABLES = 'VEGETABLES',
  MEAT = 'MEAT',
  FISH = 'FISH',
  OTHER = 'OTHER'
}

export enum QualityGrade {
  A = 'A',
  B = 'B'
}

export enum ListingStatus {
  ACTIVE = 'ACTIVE',
  SOLD_OUT = 'SOLD_OUT',
  EXPIRED = 'EXPIRED',
  CANCELLED = 'CANCELLED'
}

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED',
  DISPUTED = 'DISPUTED',
  REFUNDED = 'REFUNDED'
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  AUTHORIZED = 'AUTHORIZED',
  CAPTURED = 'CAPTURED',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED'
}

export enum DisputeStatus {
  OPEN = 'OPEN',
  UNDER_REVIEW = 'UNDER_REVIEW',
  RESOLVED = 'RESOLVED',
  CLOSED = 'CLOSED'
}

export enum NotificationType {
  NEW_LISTING = 'NEW_LISTING',
  ORDER_UPDATE = 'ORDER_UPDATE',
  PAYMENT_EVENT = 'PAYMENT_EVENT',
  REVIEW_RECEIVED = 'REVIEW_RECEIVED'
}

// ============================================================================
// VALUE OBJECTS
// ============================================================================

export interface GeoLocation {
  latitude: number;
  longitude: number;
  streetAddress: string;
  city: string;
  comment?: string;
}

export interface TimeRange {
  pickUpStartTime: Date;
  pickUpEndTime: Date;
}

// ============================================================================
// USER & PROFILE
// ============================================================================

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
  profile: Profile;
}

export interface Profile {
  id: string;
  userId: string;
  displayName: string;
  tradeRegistrationNo: string;
  phone: string;
  pictureUrl?: string;
  location: GeoLocation;
}

export interface SellerProfile extends Profile {
  businessName: string;
  isVerified: boolean;
  avgRating: number;
  totalRevenue: number;
  preventedWasteKg: number;
}

export interface BuyerProfile extends Profile {
  totalSavedKg: number;
  preferredCategories: ProductCategory[];
  preferredKeywords: string[];
  maxRadiusKm: number;
  notificationsEnabled: boolean;
  subscription?: Subscription;
}

// ============================================================================
// SUBSCRIPTION
// ============================================================================

export interface Subscription {
  id: string;
  buyerId: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  startDate: Date;
  endDate?: Date;
  externalPaymentRef: string;
}

// ============================================================================
// LISTINGS
// ============================================================================

export interface Listing {
  id: string;
  sellerId: string;
  productName: string;
  category: ProductCategory;
  qualityGrade: QualityGrade;
  availableQtyKg: number;
  status: ListingStatus;
  photoUrls: string[];
  deadline: Date;
  pickupWindow: TimeRange;
  location: GeoLocation;
}

export interface GroupBuyListing extends Listing {
  pricePerKg: number;
  currentReservedQty: number;
  minThresholdQty: number;
}

export interface DirectListing extends Listing {
  fixedPrice: number;
}

// ============================================================================
// ORDERS & PAYMENTS
// ============================================================================

export interface OrderPosition {
  id: string;
  orderId: string;
  listingId: string;
  unitPrice: number;
  quantityKg: number;
  subTotal: number;
}

export interface Order {
  id: string;
  buyerId: string;
  sellerId: string;
  finalQtyKg: number;
  finalPriceTotal: number;
  transactionFee: number;
  status: OrderStatus;
  qrCodeRef: string;
  createdAt: Date;
  completedAt?: Date;
  positions: OrderPosition[];
  payment: Payment;
}

export interface Payment {
  id: string;
  orderId: string;
  amount: number;
  externalPaymentRef: string;
  status: PaymentStatus;
  createdAt: Date;
}

// ============================================================================
// REVIEWS & DISPUTES
// ============================================================================

export interface Review {
  id: string;
  orderId: string;
  sellerId: string;
  buyerId: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface Dispute {
  id: string;
  orderId: string;
  reason: string;
  status: DisputeStatus;
  createdAt: Date;
  resolvedAt?: Date;
}

// ============================================================================
// NOTIFICATIONS
// ============================================================================

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  message: string;
  createdAt: Date;
  readAt?: Date;
}

// ============================================================================
// API REQUEST/RESPONSE TYPES
// ============================================================================

export interface SellerRegistrationRequest {
  email: string;
  password: string;
  displayName: string;
  businessName: string;
  phone: string;
  tradeRegistrationNo: string;
  standLocation: string;
  marketLocation: string;
  gewerbescheinDocument: File;
}

export interface BuyerRegistrationRequest {
  email: string;
  password: string;
  displayName: string;
  phone: string;
  tradeRegistrationNo: string;
  preferredCategories: ProductCategory[];
  preferredKeywords?: string[];
  maxRadiusKm: number;
  notificationsEnabled: boolean;
  subscriptionPlan: SubscriptionPlan;
  referralCode?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface CreateListingRequest {
  productName: string;
  category: ProductCategory;
  qualityGrade: QualityGrade;
  availableQtyKg: number;
  pricePerKg?: number;
  fixedPrice?: number;
  photoUrls: string[];
  pickupWindow: TimeRange;
  location: GeoLocation;
  isGroupBuy: boolean;
  minThresholdQty?: number;
}

export interface CreateOrderRequest {
  listingId: string;
  quantityKg: number;
}

export interface CreateReviewRequest {
  orderId: string;
  rating: number;
  comment: string;
}

export interface CreateDisputeRequest {
  orderId: string;
  reason: string;
  evidencePhotos?: string[];
}

// ============================================================================
// PAYMENTS & PAYOUTS
// ============================================================================

export interface PaymentMethod {
  id: string;
  userId: string;
  provider: string; // e.g., 'stripe'
  providerId: string; // token or provider-managed id (e.g., pm_...)
  last4: string;
  brand: string;
  expMonth: number;
  expYear: number;
  isDefault: boolean;
  createdAt: Date;
}

export interface PayoutAccount {
  id: string;
  sellerId: string;
  provider: string; // e.g., 'stripe'
  providerAccountId?: string; // connected account id (e.g., acct_...)
  ibanLast4?: string;
  currency?: string;
  status: 'connected' | 'pending' | 'verification_required' | 'not_connected';
  createdAt: Date;
  metadata?: Record<string, string>;
}
