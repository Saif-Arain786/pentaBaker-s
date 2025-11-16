
import React from 'react';
import type { Cart } from '../types';
import { BackIcon, HeartIcon } from './Icons';

interface CartScreenProps {
  cart: Cart;
  onConfirm: () => void;
  onEdit: () => void;
}

const CartScreen: React.FC<CartScreenProps> = ({ cart, onConfirm, onEdit }) => {
  const { item, total, tax, grandTotal } = cart;
  
  return (
    <div className="bg-pink-50 min-h-screen flex flex-col">
       <header className="bg-red-200 p-4 sticky top-0 z-10 shadow-md flex items-center">
        <button onClick={onEdit} className="text-red-800">
          <BackIcon className="h-6 w-6" />
        </button>
        <h1 className="text-xl font-bold text-red-900 text-center flex-grow">Confirm The Price</h1>
      </header>
      
      <main className="flex-grow p-6">
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-red-900">{item.baseName}</h2>
            <button className="text-red-400 hover:text-red-500">
              <HeartIcon className="w-6 h-6" />
            </button>
          </div>
          
          <div className="space-y-3 text-red-800 border-b border-red-200 pb-4 mb-4">
            <p className="font-semibold text-lg">1. Custom Cake</p>
            <ul className="list-disc list-inside pl-2 text-sm text-red-700">
              <li>Flavor: {item.flavor.name}</li>
              <li>Size: {item.size.name}</li>
              <li>Shape: {item.shape.name}</li>
              {item.decorations.length > 0 && (
                <li>Decorations: {item.decorations.map(d => d.name).join(', ')}</li>
              )}
            </ul>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-red-800">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-red-800">
              <span>Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg text-red-900">
              <span>Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </main>

      <footer className="p-4 space-y-3 bg-pink-50">
        <button 
          onClick={onConfirm}
          className="w-full bg-red-500 text-white font-bold py-4 px-4 rounded-xl shadow-lg hover:bg-red-600 transition-transform transform hover:scale-105"
        >
          Confirm the payment
        </button>
        <button 
          onClick={onEdit}
          className="w-full bg-white text-red-500 font-bold py-4 px-4 rounded-xl border border-red-300 shadow-sm hover:bg-red-100 transition-all"
        >
          Back to edit my cake
        </button>
      </footer>
    </div>
  );
};

export default CartScreen;
