import { createBrowserRouter } from 'react-router';
import { LandingPage } from './components/LandingPage';
import { SignInPage } from './components/SignInPage';
import { SignUpPage } from './components/SignUpPage';
import { SellerDashboard } from './components/SellerDashboard';
import { BuyerBrowsePage } from './components/BuyerBrowsePage';
import { ListingDetailPage } from './components/ListingDetailPage';
import { BuyerDashboard } from './components/BuyerDashboard';
import { OrderConfirmationPage } from './components/OrderConfirmationPage';
import { BuyerSettingsPage } from './components/BuyerSettingsPage';
import { SellerSettingsPage } from './components/SellerSettingsPage';
import { BuyerNotificationsPage } from './components/BuyerNotificationsPage';
import { SellerPayoutsPage } from './components/Payments/SellerPayoutsPage';
import { BuyerPaymentsPage } from './components/Payments/BuyerPaymentsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/signin',
    element: <SignInPage />,
  },
  {
    path: '/signup',
    element: <SignUpPage />,
  },
  {
    path: '/seller/dashboard',
    element: <SellerDashboard />,
  },
  {
    path: '/seller/settings',
    element: <SellerSettingsPage />,
  },
  {
    path: '/seller/payouts',
    element: <SellerPayoutsPage />,
  },
  {
    path: '/seller/payout-history',
    element: <div className="p-8">Seller payout history (placeholder)</div>,
  },
  {
    path: '/buyer/browse',
    element: <BuyerBrowsePage />,
  },
  {
    path: '/buyer/dashboard',
    element: <BuyerDashboard />,
  },
  {
    path: '/buyer/settings',
    element: <BuyerSettingsPage />,
  },
  {
    path: '/buyer/payments',
    element: <BuyerPaymentsPage />,
  },
  {
    path: '/buyer/payment-history',
    element: <div className="p-8">Buyer payment history (placeholder)</div>,
  },
  {
    path: '/buyer/notifications',
    element: <BuyerNotificationsPage />,
  },
  {
    path: '/listing/:id',
    element: <ListingDetailPage />,
  },
  {
    path: '/order/confirmation/:id',
    element: <OrderConfirmationPage />,
  },
  {
    path: '*',
    element: (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2">404</h1>
          <p className="text-muted-foreground mb-4">Page not found</p>
          <a href="/" className="text-primary hover:underline">
            Go back home
          </a>
        </div>
      </div>
    ),
  },
]);
