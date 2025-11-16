
import React, { useState } from 'react';
import type { Cart, DeliveryOption } from '../types';
import { BackIcon } from './Icons';
import { DELIVERY_OPTIONS } from '../constants';

interface CheckoutScreenProps {
  cart: Cart;
  onBack: () => void;
  onPaymentComplete: () => void;
}

const CheckoutScreen: React.FC<CheckoutScreenProps> = ({ cart, onBack, onPaymentComplete }) => {
  const [selectedDelivery, setSelectedDelivery] = useState<DeliveryOption>(DELIVERY_OPTIONS[0]);
  
  const finalTotal = cart.grandTotal + selectedDelivery.price;

  return (
    <div className="bg-pink-50 min-h-screen">
      <header className="bg-red-200 p-4 sticky top-0 z-10 shadow-md flex items-center">
        <button onClick={onBack} className="text-red-800">
          <BackIcon className="h-6 w-6" />
        </button>
        <h1 className="text-xl font-bold text-red-900 text-center flex-grow">Checkout</h1>
      </header>

      <main className="p-6 space-y-8">
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-lg font-bold text-red-900 mb-4">Payment Confirmation</h2>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-red-700 mb-1">Your Card Detail</label>
            <div className="flex space-x-2">
              <input type="text" placeholder="xxxx-xxxx-xxxx-xxxx" className="w-2/3 p-3 border border-red-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400" />
              <input type="text" placeholder="CVC" className="w-1/3 p-3 border border-red-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400" />
            </div>
          </div>

          <div className="border-t border-red-200 pt-4 mt-4 space-y-2">
             <div className="flex justify-between items-start">
                <span className="text-red-800 font-semibold">{cart.item.baseName}</span>
                <span className="text-red-900 font-bold">${cart.total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-red-700">
              <span>Tax</span>
              <span>${cart.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-red-700">
                <span>Delivery Fee</span>
                <span>${selectedDelivery.price.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg text-red-900 border-t border-red-200 pt-2 mt-2">
              <span>Total</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-lg font-bold text-red-900 mb-4">Delivery Option</h2>
            <div className="space-y-3">
                {DELIVERY_OPTIONS.map(option => (
                <button
                    key={option.id}
                    onClick={() => setSelectedDelivery(option)}
                    className={`w-full p-4 border-2 rounded-lg text-left flex justify-between items-center transition-all ${
                    selectedDelivery.id === option.id
                        ? 'border-red-500 bg-red-50 shadow-inner'
                        : 'border-red-200 bg-white hover:border-red-300'
                    }`}
                >
                    <div>
                    <p className="font-semibold text-red-900">{option.name}</p>
                    <p className="text-sm text-red-700">{option.description}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                        <span className="font-bold text-red-900">${option.price.toFixed(2)}</span>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedDelivery.id === option.id ? 'border-red-500 bg-red-500' : 'border-red-300'}`}>
                            {selectedDelivery.id === option.id && <div className="w-2 h-2 bg-white rounded-full"></div>}
                        </div>
                    </div>
                </button>
                ))}
            </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-lg font-bold text-red-900 mb-4">Select the date and time</h2>
            <div className="grid grid-cols-3 gap-2 mb-4">
                <select className="p-3 border border-red-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-red-400"><option>Date</option></select>
                <select className="p-3 border border-red-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-red-400"><option>Month</option></select>
                <select className="p-3 border border-red-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-red-400"><option>Year</option></select>
            </div>
            
            <h2 className="text-lg font-bold text-red-900 mb-2">Time & Letter for receiver</h2>
            <select className="w-full p-3 border border-red-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-red-400 mb-4">
                <option>12:00 PM</option>
            </select>
            <textarea placeholder="Dear xxx," className="w-full h-24 p-3 border border-red-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"></textarea>
        </div>
      </main>

       <footer className="p-4 bg-pink-50/80 backdrop-blur-sm sticky bottom-0">
        <button 
          onClick={onPaymentComplete}
          className="w-full bg-red-500 text-white font-bold py-4 px-4 rounded-xl shadow-lg hover:bg-red-600 transition-transform transform hover:scale-105"
        >
          Payment Completion
        </button>
      </footer>
    </div>
  );
};

export default CheckoutScreen;