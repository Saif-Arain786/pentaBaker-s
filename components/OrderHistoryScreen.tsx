import React, { useState, useMemo } from 'react';
import { BackIcon } from './Icons';

// Updated mock data with image URLs and quantity
const mockOrders = [
  {
    id: 'ORD12345',
    date: 'October 25, 2023',
    total: 45.98,
    status: 'Delivered',
    items: [
      { name: 'Mickey Mouse Cake', quantity: 1, image: 'https://img.freepik.com/free-photo/vibrant-cake-with-stars-balloons-celebrating-child-s-birthday_157027-3806.jpg?w=996' },
      { name: 'Happy Birthday Sign', quantity: 1, image: 'https://img.freepik.com/free-vector/realistic-happy-birthday-lettering_52683-88881.jpg?w=740' }
    ],
  },
  {
    id: 'ORD12332',
    date: 'September 12, 2023',
    total: 32.50,
    status: 'Delivered',
    items: [
      { name: 'Fiction-style Cake', quantity: 1, image: 'https://images.pexels.com/photos/2067423/pexels-photo-2067423.jpeg?auto=compress&cs=tinysrgb&w=400' }
    ],
  },
  {
    id: 'ORD12301',
    date: 'July 2, 2023',
    total: 51.25,
    status: 'Delivered',
    items: [
      { name: 'AI Generated Cake', quantity: 1, image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=600' },
      { name: 'Plates & Cutlery', quantity: 2, image: 'https://img.freepik.com/free-photo/top-view-colorful-birthday-tableware_23-2148493102.jpg?w=996' },
      { name: 'Candles (10 pack)', quantity: 1, image: 'https://images.pexels.com/photos/1055271/pexels-photo-1055271.jpeg?auto=compress&cs=tinysrgb&w=400' }
    ],
  },
   {
    id: 'ORD12295',
    date: 'June 15, 2023',
    total: 28.75,
    status: 'Delivered',
    items: [
      { name: 'Red Velvet Cake', quantity: 1, image: 'https://images.pexels.com/photos/1400172/pexels-photo-1400172.jpeg?auto=compress&cs=tinysrgb&w=400' }
    ],
  },
   {
    id: 'ORD12280',
    date: 'May 1, 2023',
    total: 41.99,
    status: 'Delivered',
    items: [
      { name: 'Choco-peanut', quantity: 1, image: 'https://images.pexels.com/photos/4110008/pexels-photo-4110008.jpeg?auto=compress&cs=tinysrgb&w=400' },
      { name: 'Sticker Set', quantity: 1, image: 'https://img.freepik.com/free-vector/flat-design-super-mario-sticker-collection_23-2149397696.jpg?w=740' }
    ],
  },
];

const ORDERS_PER_PAGE = 2;


interface OrderHistoryScreenProps {
  onBack: () => void;
}

const OrderHistoryScreen: React.FC<OrderHistoryScreenProps> = ({ onBack }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(mockOrders.length / ORDERS_PER_PAGE);

  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * ORDERS_PER_PAGE;
    const endIndex = startIndex + ORDERS_PER_PAGE;
    return mockOrders.slice(startIndex, endIndex);
  }, [currentPage]);

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };


  return (
    <div className="bg-pink-100 min-h-screen text-red-900">
      <header className="bg-red-200 p-4 sticky top-0 z-10 shadow-md flex items-center">
        <button onClick={onBack} className="flex items-center font-semibold">
          <BackIcon className="h-6 w-6 mr-2" /> Order History
        </button>
      </header>
      <main className="p-6">
        {mockOrders.length === 0 ? (
           <div className="text-center py-10">
            <h2 className="text-2xl font-bold mb-4">No Past Orders</h2>
            <p className="text-red-700">You haven't placed any orders yet. Let's change that!</p>
           </div>
        ) : (
          <>
            <div className="space-y-4">
              {paginatedOrders.map((order) => (
                <div key={order.id} className="bg-white p-4 rounded-xl shadow-md text-left transition-transform hover:scale-[1.02]">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-bold text-lg">Order #{order.id}</p>
                      <p className="text-sm text-red-500">{order.date}</p>
                    </div>
                    <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">{order.status}</span>
                  </div>
                  <div className="border-t border-red-100 my-2"></div>
                  <div className="text-sm text-red-800 mb-3">
                    <p className="font-semibold mb-2">Items:</p>
                    <div className="space-y-2">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover shadow-sm" />
                          <span>{item.quantity} x {item.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                      <span className="font-bold text-xl text-red-900">${order.total.toFixed(2)}</span>
                      <button className="bg-red-100 text-red-700 font-semibold py-1 px-4 rounded-full text-sm hover:bg-red-200">
                        View Details
                      </button>
                  </div>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center space-x-4">
                <button
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                  className="bg-red-200 text-red-700 font-semibold py-2 px-4 rounded-lg hover:bg-red-300 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                <span className="font-semibold text-red-800">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className="bg-red-200 text-red-700 font-semibold py-2 px-4 rounded-lg hover:bg-red-300 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default OrderHistoryScreen;