
import React, { useState, useCallback } from 'react';
import type { Cart, CustomCake, User } from './types';
import { Page } from './types';
import { MOCK_USER, TAX_RATE } from './constants';
import WelcomeScreen from './components/WelcomeScreen';
import HomeScreen from './components/HomeScreen';
import BuildCakeScreen from './components/BuildCakeScreen';
import CartScreen from './components/CartScreen';
import CheckoutScreen from './components/CheckoutScreen';
import ConfirmationScreen from './components/ConfirmationScreen';
import ProfileScreen from './components/ProfileScreen';
import CakeListScreen from './components/CakeListScreen';
import Chatbot from './components/Chatbot';
import OrderHistoryScreen from './components/OrderHistoryScreen';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Welcome);
  const [user] = useState<User>(MOCK_USER);
  const [cart, setCart] = useState<Cart | null>(null);
  const [initialCake, setInitialCake] = useState<Partial<CustomCake> | null>(null);

  const navigate = useCallback((page: Page) => {
    window.scrollTo(0, 0);
    setCurrentPage(page);
  }, []);

  const handleAddToCart = (item: CustomCake) => {
    const total = item.flavor.price + item.size.price + item.shape.price + item.decorations.reduce((sum, d) => sum + d.price, 0);
    const tax = total * TAX_RATE;
    const grandTotal = total + tax;
    setCart({ item, total, tax, grandTotal });
    navigate(Page.Cart);
  };

  const handleStartBuild = (cakeConfig?: Partial<CustomCake>) => {
    if (cakeConfig) {
        setInitialCake(cakeConfig);
    } else {
        setInitialCake(null);
    }
    navigate(Page.BuildCake);
  }

  const handleCheckout = () => {
    setCart(null);
    setInitialCake(null);
    navigate(Page.Confirmation);
  }

  const renderPage = () => {
    switch (currentPage) {
      case Page.Welcome:
        return <WelcomeScreen onNavigate={() => navigate(Page.Home)} />;
      case Page.Home:
        return <HomeScreen onNavigate={navigate} onStartBuild={handleStartBuild} />;
      case Page.BuildCake:
        return <BuildCakeScreen onAddToCart={handleAddToCart} onBack={() => navigate(Page.Home)} initialConfig={initialCake} />;
      case Page.Cart:
        return cart ? <CartScreen cart={cart} onConfirm={() => navigate(Page.Checkout)} onEdit={() => navigate(Page.BuildCake)} /> : <HomeScreen onNavigate={navigate} onStartBuild={handleStartBuild} />;
      case Page.Checkout:
        return cart ? <CheckoutScreen cart={cart} onBack={() => navigate(Page.Cart)} onPaymentComplete={handleCheckout} /> : <HomeScreen onNavigate={navigate} onStartBuild={handleStartBuild} />;
      case Page.Confirmation:
        return <ConfirmationScreen onDone={() => navigate(Page.Home)} />;
      case Page.Profile:
        return <ProfileScreen user={user} onBack={() => navigate(Page.Home)} onNavigate={navigate} />;
      case Page.CakeList:
        return <CakeListScreen onBack={() => navigate(Page.Home)} onStartBuild={handleStartBuild} />;
      case Page.OrderHistory:
        return <OrderHistoryScreen onBack={() => navigate(Page.Profile)} />;
      default:
        return <WelcomeScreen onNavigate={() => navigate(Page.Home)} />;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen font-sans bg-white shadow-2xl">
      {renderPage()}
      <Chatbot />
    </div>
  );
};

export default App;