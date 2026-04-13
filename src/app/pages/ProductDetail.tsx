import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { fetchProductById } from '../api';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';
import { ChevronLeft, Plus, Minus } from 'lucide-react';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addItem, loading: cartLoading } = useCart();
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProductById(id)
        .then(data => {
          setProduct(data);
          setLoading(false);
        })
        .catch(error => {
          console.error(error);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-black border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
        <h2 className="text-3xl font-['Playfair_Display'] text-black mb-4">Product Not Found</h2>
        <Link to="/shop" className="text-sm font-['Inter'] tracking-[0.2em] uppercase border-b border-black pb-1 hover:text-gray-600">Return to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = async () => {
    setAdding(true);
    await addItem(product.id, quantity);
    setAdding(false);
    navigate('/cart');
  };

  return (
    <div className="flex-grow bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        <Link to="/shop" className="inline-flex items-center text-xs text-gray-500 font-['Inter'] tracking-widest uppercase hover:text-black mb-12 transition-colors">
          <ChevronLeft size={16} className="mr-1" /> Back to Shop
        </Link>
        
        <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
          {/* Image */}
          <div className="w-full md:w-1/2">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="aspect-[4/5] bg-gray-50 relative overflow-hidden group"
            >
              <img 
                src={product.imageUrl} 
                alt={product.name}
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          </div>
          
          {/* Details */}
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-xs text-gray-400 font-['Inter'] tracking-[0.2em] uppercase mb-4">
                {product.category}
              </p>
              <h1 className="text-4xl md:text-5xl font-['Playfair_Display'] text-black mb-6">
                {product.name}
              </h1>
              <p className="text-2xl font-['Inter'] font-light text-gray-900 mb-8">
                ${product.price.toLocaleString('en-US')}
              </p>
              
              <div className="h-px w-full bg-gray-200 mb-8"></div>
              
              <p className="text-gray-600 font-['Inter'] leading-relaxed mb-8">
                {product.description}
              </p>
              
              <div className="mb-10">
                <h3 className="text-xs font-['Inter'] uppercase tracking-widest font-semibold text-black mb-4">Details</h3>
                <ul className="space-y-3 border-l border-gray-200 pl-4">
                  {product.details?.map((detail: string, i: number) => (
                    <li key={i} className="text-sm font-['Inter'] text-gray-500">{detail}</li>
                  ))}
                </ul>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6 mb-8">
                <div className="flex items-center justify-between border border-gray-300 w-full sm:w-32 px-4 py-3">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="text-gray-400 hover:text-black transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="font-['Inter'] text-sm w-8 text-center">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="text-gray-400 hover:text-black transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                
                <button 
                  onClick={handleAddToCart}
                  disabled={adding || cartLoading}
                  className="flex-grow bg-black text-white font-['Inter'] text-xs font-semibold tracking-widest uppercase py-4 hover:bg-gray-800 transition-colors disabled:bg-gray-400"
                >
                  {adding ? 'Adding...' : 'Add to Bag'}
                </button>
              </div>
              
              <div className="mt-8 flex items-center justify-between text-xs text-gray-400 font-['Inter'] tracking-widest uppercase">
                <span>Free Global Shipping</span>
                <span>Complimentary Returns</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};