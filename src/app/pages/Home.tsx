import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { fetchProducts } from '../api';
import { ArrowRight } from 'lucide-react';

export const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);

  useEffect(() => {
    fetchProducts().then(products => {
      // Pick first 3 products for featured
      setFeaturedProducts(products.slice(0, 3));
    }).catch(console.error);
  }, []);

  return (
    <div className="flex flex-col bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="https://images.unsplash.com/photo-1762605135012-56a59a059e60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwZWRpdG9yaWFsJTIwbWluaW1hbGlzdHxlbnwxfHx8fDE3NzYwNzEzMjN8MA&ixlib=rb-4.1.0&q=80&w=1080" 
            alt="Luxury Editorial" 
            className="w-full h-full object-cover object-center opacity-60"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-['Playfair_Display'] text-white font-medium mb-6 leading-tight"
          >
            The Art of Elegance
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-gray-300 font-['Inter'] text-sm md:text-base tracking-[0.2em] uppercase max-w-xl mb-12"
          >
            Curated collections for the discerning individual
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <Link 
              to="/shop" 
              className="group flex items-center bg-white text-black px-8 py-4 font-['Inter'] text-xs font-semibold tracking-widest uppercase hover:bg-gray-100 transition-colors"
            >
              Explore Collection
              <ArrowRight size={16} className="ml-3 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-['Playfair_Display'] text-black mb-4">Curated Excellence</h2>
            <p className="text-gray-500 font-['Inter'] max-w-md leading-relaxed">
              Discover our signature pieces, meticulously selected to elevate your everyday aesthetics.
            </p>
          </div>
          <Link 
            to="/shop" 
            className="hidden md:inline-flex items-center text-xs font-['Inter'] tracking-[0.2em] font-medium uppercase border-b border-black pb-1 hover:text-gray-600 transition-colors"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {featuredProducts.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <Link to={`/shop/${product.id}`} className="block">
                <div className="aspect-[4/5] bg-gray-50 mb-6 overflow-hidden relative">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400 font-['Inter'] tracking-[0.2em] uppercase mb-2">{product.category}</p>
                  <h3 className="text-lg font-['Playfair_Display'] text-black mb-2">{product.name}</h3>
                  <p className="text-sm font-['Inter'] text-gray-700">
                    ${product.price.toLocaleString('en-US')}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Link 
            to="/shop" 
            className="inline-flex items-center text-xs font-['Inter'] tracking-[0.2em] font-medium uppercase border-b border-black pb-1 hover:text-gray-600 transition-colors"
          >
            View All
          </Link>
        </div>
      </section>
      
      {/* Brand Story */}
      <section className="py-24 bg-[#F8F8F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1769509456084-dacd3cde0e20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwc2NhcmYlMjBsdXh1cnklMjBmYXNoaW9ufGVufDF8fHx8MTc3NjA3MTMyMnww&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Craftsmanship" 
                className="w-full h-[600px] object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="max-w-lg"
            >
              <h2 className="text-4xl font-['Playfair_Display'] text-black mb-8">Uncompromising Craftsmanship</h2>
              <p className="text-gray-600 font-['Inter'] leading-loose mb-8">
                Every piece in our collection is born from a devotion to exceptional materials and artisanal techniques. We travel the world to partner with heritage ateliers that share our vision for timeless design and rigorous attention to detail.
              </p>
              <p className="text-gray-600 font-['Inter'] leading-loose mb-10">
                It's not just about what you wear or carry—it's about how it makes you feel. An extension of your narrative, crafted to endure.
              </p>
              <Link 
                to="/about" 
                className="inline-flex items-center text-xs font-['Inter'] tracking-[0.2em] font-medium uppercase border-b border-black pb-1 hover:text-gray-600 transition-colors"
              >
                Our Story
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};