import React, { useState } from 'react';
import { useCart } from './CartContext';
import { Link } from 'react-router-dom';

export default function CartPage() {
  const { cart, updateQty, removeFromCart, clearCart } = useCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const [showCheckout, setShowCheckout] = useState(false);

  return (
    <div className="min-h-screen w-full bg-gray-100 flex flex-col items-center justify-start py-12">
      <div className="w-full max-w-3xl bg-white p-8 rounded shadow-lg">
        <h2 className="text-3xl font-bold mb-8 text-center">Your Cart</h2>
        {cart.length === 0 ? (
          <div className="text-center text-gray-500">Your cart is empty.</div>
        ) : (
          <div>
            <ul className="divide-y divide-gray-200 mb-8">
              {cart.map((item, idx) => (
                <li key={item.id + item.size} className="flex items-center justify-between py-6">
                  <div className="flex items-center">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded mr-6" />
                    <div>
                      <div className="font-semibold text-lg">{item.name}</div>
                      <div className="text-sm text-gray-500">Size: {item.size}</div>
                      <div className="flex items-center space-x-2 mt-2">
                        <button
                          className="px-2 py-1 border rounded"
                          onClick={() => updateQty(item.id, item.size, Math.max(1, item.qty - 1))}
                        >-</button>
                        <span>{item.qty}</span>
                        <button
                          className="px-2 py-1 border rounded"
                          onClick={() => updateQty(item.id, item.size, item.qty + 1)}
                        >+</button>
                        <button
                          className="ml-4 text-red-500 hover:underline"
                          onClick={() => removeFromCart(item.id, item.size)}
                        >Remove</button>
                      </div>
                    </div>
                  </div>
                  <div className="font-bold text-lg">₹{(item.price * item.qty).toFixed(2)}</div>
                </li>
              ))}
            </ul>
            <div className="flex justify-between items-center text-2xl font-bold mb-6">
              <span>Total:</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center gap-4">
              <Link to="/home" className="text-blue-600 hover:underline text-lg">Continue Shopping</Link>
              <button
                className="bg-green-600 text-white px-6 py-2 rounded text-lg hover:bg-green-700"
                onClick={() => setShowCheckout(true)}
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-lg relative">
            <button className="absolute top-2 right-2 text-2xl" onClick={() => setShowCheckout(false)}>&times;</button>
            <h3 className="text-2xl font-bold mb-4 text-center">Checkout</h3>
            {/* Payment form will be added here */}
            <div className="text-center text-gray-600 mb-4">Select a payment method:</div>
            <div className="flex flex-col gap-4">
              <button className="border rounded px-4 py-2 hover:bg-gray-100 text-left">Credit/Debit Card</button>
              <button className="border rounded px-4 py-2 hover:bg-gray-100 text-left">UPI</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 