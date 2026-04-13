import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { motion } from 'motion/react';
import { fetchProducts } from '../api';

export const Shop = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');

  useEffect(() => {
    fetchProducts().then(data => {
      setProducts(data);
      setLoading(false);
    }).catch(error => {
      console.error(error);
      setLoading(false);
    });
  }, []);

  const categories = ['All', 'Watches', 'Bags', 'Jewelry', 'Fragrance', 'Accessories'];
  
  const filteredProducts = categoryFilter 
    ? products.filter(p => p.category === categoryFilter)
    : products;

  const handleCategoryClick = (category: string) => {
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-black border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="flex-grow bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-['Playfair_Display'] text-black mb-6">
            {categoryFilter ? categoryFilter : 'The Collection'}
          </h1>
          <p className="text-gray-500 font-['Inter'] max-w-xl mx-auto leading-relaxed">
            A meticulously curated selection of exceptional pieces, designed to stand the test of time.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`text-xs font-['Inter'] tracking-[0.2em] uppercase transition-colors pb-1 border-b ${
                (categoryFilter === cat) || (!categoryFilter && cat === 'All')
                  ? 'border-black text-black font-semibold'
                  : 'border-transparent text-gray-400 hover:text-black hover:border-black/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
          {filteredProducts.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <Link to={`/shop/${product.id}`} className="block">
                <div className="aspect-[4/5] bg-[#F9F9F9] mb-6 overflow-hidden relative">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  />
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-gray-400 font-['Inter'] tracking-[0.2em] uppercase mb-2">
                    {product.category}
                  </p>
                  <h3 className="text-base font-['Playfair_Display'] text-black mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm font-['Inter'] text-gray-700">
                    ${product.price.toLocaleString('en-US')}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 font-['Inter']">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};