import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useCart } from '../context/CartContext';
import { checkout } from '../api';
import { motion } from 'motion/react';
import { CheckCircle } from 'lucide-react';

export const Checkout = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    country: '',
    zipCode: '',
    cardNumber: '',
    expiry: '',
    cvc: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await checkout(formData);
      if (res.success) {
        setOrderId(res.orderId);
        setSuccess(true);
        clearCart(); // Local clear since backend deleted it
      }
    } catch (error) {
      console.error(error);
      alert('Checkout failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center min-h-[70vh] px-4 text-center bg-white">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="mb-8"
        >
          <CheckCircle size={80} className="text-black mx-auto" strokeWidth={1} />
        </motion.div>
        
        <h2 className="text-4xl font-['Playfair_Display'] text-black mb-6">Order Confirmed</h2>
        <p className="text-gray-500 font-['Inter'] max-w-md mb-8 leading-relaxed">
          Thank you for your purchase. Your order <span className="text-black font-semibold">{orderId}</span> has been received and is being processed.
        </p>
        <p className="text-sm font-['Inter'] text-gray-400 mb-12">
          A confirmation email has been sent to {formData.email}
        </p>
        
        <button 
          onClick={() => navigate('/shop')}
          className="bg-black text-white px-8 py-4 font-['Inter'] text-xs font-semibold tracking-widest uppercase hover:bg-gray-800 transition-colors"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  if (cart.items.length === 0 && !success) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center min-h-[70vh] px-4 text-center bg-white">
        <h2 className="text-3xl font-['Playfair_Display'] text-black mb-6">Your Bag is Empty</h2>
        <button 
          onClick={() => navigate('/shop')}
          className="bg-black text-white px-8 py-4 font-['Inter'] text-xs font-semibold tracking-widest uppercase hover:bg-gray-800 transition-colors"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="flex-grow bg-[#FAFAFA] py-16 md:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-['Playfair_Display'] text-black mb-6">Secure Checkout</h1>
          <p className="text-xs text-gray-400 font-['Inter'] tracking-[0.2em] uppercase">
            Complete your purchase
          </p>
        </div>

        <div className="bg-white p-8 md:p-12 shadow-sm border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-12 font-['Inter']">
            
            {/* Contact Information */}
            <div className="space-y-6">
              <h2 className="text-xl font-['Playfair_Display'] text-black border-b border-gray-200 pb-4">
                1. Contact Information
              </h2>
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label htmlFor="email" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    value={formData.email} 
                    onChange={handleChange}
                    className="w-full border-b border-gray-300 py-3 px-2 text-sm text-black focus:outline-none focus:border-black transition-colors bg-transparent placeholder-gray-300"
                    placeholder="Enter your email"
                  />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="space-y-6">
              <h2 className="text-xl font-['Playfair_Display'] text-black border-b border-gray-200 pb-4">
                2. Shipping Address
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">First Name</label>
                  <input type="text" id="firstName" name="firstName" required value={formData.firstName} onChange={handleChange} className="w-full border-b border-gray-300 py-3 px-2 text-sm text-black focus:outline-none focus:border-black transition-colors bg-transparent" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Last Name</label>
                  <input type="text" id="lastName" name="lastName" required value={formData.lastName} onChange={handleChange} className="w-full border-b border-gray-300 py-3 px-2 text-sm text-black focus:outline-none focus:border-black transition-colors bg-transparent" />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="address" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Address</label>
                  <input type="text" id="address" name="address" required value={formData.address} onChange={handleChange} className="w-full border-b border-gray-300 py-3 px-2 text-sm text-black focus:outline-none focus:border-black transition-colors bg-transparent" />
                </div>
                <div>
                  <label htmlFor="city" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">City</label>
                  <input type="text" id="city" name="city" required value={formData.city} onChange={handleChange} className="w-full border-b border-gray-300 py-3 px-2 text-sm text-black focus:outline-none focus:border-black transition-colors bg-transparent" />
                </div>
                <div>
                  <label htmlFor="country" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Country</label>
                  <input type="text" id="country" name="country" required value={formData.country} onChange={handleChange} className="w-full border-b border-gray-300 py-3 px-2 text-sm text-black focus:outline-none focus:border-black transition-colors bg-transparent" />
                </div>
                <div>
                  <label htmlFor="zipCode" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Postal Code</label>
                  <input type="text" id="zipCode" name="zipCode" required value={formData.zipCode} onChange={handleChange} className="w-full border-b border-gray-300 py-3 px-2 text-sm text-black focus:outline-none focus:border-black transition-colors bg-transparent" />
                </div>
              </div>
            </div>

            {/* Payment Info */}
            <div className="space-y-6">
              <h2 className="text-xl font-['Playfair_Display'] text-black border-b border-gray-200 pb-4">
                3. Payment Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label htmlFor="cardNumber" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Card Number</label>
                  <input type="text" id="cardNumber" name="cardNumber" required value={formData.cardNumber} onChange={handleChange} className="w-full border-b border-gray-300 py-3 px-2 text-sm text-black focus:outline-none focus:border-black transition-colors bg-transparent placeholder-gray-300" placeholder="•••• •••• •••• ••••" />
                </div>
                <div>
                  <label htmlFor="expiry" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Expiry (MM/YY)</label>
                  <input type="text" id="expiry" name="expiry" required value={formData.expiry} onChange={handleChange} className="w-full border-b border-gray-300 py-3 px-2 text-sm text-black focus:outline-none focus:border-black transition-colors bg-transparent placeholder-gray-300" placeholder="MM/YY" />
                </div>
                <div>
                  <label htmlFor="cvc" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">CVC</label>
                  <input type="text" id="cvc" name="cvc" required value={formData.cvc} onChange={handleChange} className="w-full border-b border-gray-300 py-3 px-2 text-sm text-black focus:outline-none focus:border-black transition-colors bg-transparent placeholder-gray-300" placeholder="123" />
                </div>
              </div>
            </div>

            <div className="pt-8">
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-black text-white px-8 py-5 font-['Inter'] text-sm font-semibold tracking-widest uppercase hover:bg-gray-800 transition-colors disabled:bg-gray-400"
              >
                {loading ? 'Processing...' : 'Place Order'}
              </button>
            </div>
            
            <p className="text-center text-[10px] text-gray-400 font-['Inter'] tracking-widest uppercase mt-6">
              By placing your order, you agree to our Terms of Service and Privacy Policy.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};