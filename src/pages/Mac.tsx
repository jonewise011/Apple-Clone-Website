import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

const filters = {
  Processor: ['Apple M3', 'Apple M3 Pro', 'Apple M3 Max'],
  Memory: ['8GB unified memory', '16GB unified memory', '36GB unified memory or more'],
};

const products = [
  {
    id: 'macbook-air-13',
    name: 'MacBook Air 13-inch',
    chip: 'M3 chip',
    specs: ['8-core CPU', '8-core GPU', '8GB Unified Memory', '256GB SSD Storage'],
    price: 1099,
    image: '/macbook-air.jpg',
  },
  {
    id: 'macbook-pro-14',
    name: 'MacBook Pro 14-inch',
    chip: 'M3 Pro chip',
    specs: ['11-core CPU', '14-core GPU', '18GB Unified Memory', '512GB SSD Storage'],
    price: 1999,
    image: '/macbook-pro.jpg',
  },
  {
    id: 'imac-24',
    name: 'iMac 24-inch',
    chip: 'M3 chip',
    specs: ['8-core CPU', '10-core GPU', '8GB Unified Memory', '256GB SSD Storage'],
    price: 1299,
    image: '/imac.jpg',
  },
  {
    id: 'mac-mini',
    name: 'Mac mini',
    chip: 'M2 chip',
    specs: ['8-core CPU', '10-core GPU', '8GB Unified Memory', '256GB SSD Storage'],
    price: 599,
    image: '/mac-mini.jpg',
  },
];

export default function Mac() {
  const { addItem } = useCart();
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({});

  const toggleFilter = (group: string, value: string) => {
    setActiveFilters((prev) => {
      const current = prev[group] || [];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [group]: updated };
    });
  };

  return (
    <main className="flex-grow pt-12 pb-8 md:pb-0">
      <div className="max-w-[980px] mx-auto px-4 md:px-5 pt-[48px]">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-[54.4px] border-b border-[#d2d2d7] pb-4"
        >
          <h1 className="text-[28px] leading-[32px] tracking-[0.007em] font-semibold text-[#1d1d1f]">
            Shop Mac
          </h1>
        </motion.div>

        <div className="grid grid-cols-12 gap-5">
          {/* Sidebar Filters */}
          <aside className="hidden md:block col-span-12 md:col-span-3">
            <div className="sticky top-[80px] flex flex-col gap-[51px]">
              {Object.entries(filters).map(([group, options]) => (
                <div key={group} className="border-b border-[#d2d2d7] pb-4">
                  <h3 className="text-[17px] leading-[21px] tracking-[0.014em] font-semibold text-[#1d1d1f] mb-4">
                    {group}
                  </h3>
                  <div className="flex flex-col gap-[9.6px]">
                    {options.map((option) => {
                      const isChecked = (activeFilters[group] || []).includes(option);
                      return (
                        <label
                          key={option}
                          className="flex items-center gap-[9.6px] cursor-pointer group"
                        >
                          <div
                            className={`relative flex items-center justify-center w-5 h-5 border rounded transition-colors ${
                              isChecked
                                ? 'bg-[#0066cc] border-[#0066cc]'
                                : 'bg-white border-[#d2d2d7] group-hover:border-[#0066cc]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              className="absolute inset-0 opacity-0 cursor-pointer"
                              checked={isChecked}
                              onChange={() => toggleFilter(group, option)}
                            />
                            {isChecked && (
                              <svg
                                className="w-3 h-3 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={3}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            )}
                          </div>
                          <span className="text-[14.04px] leading-[20px] tracking-[0.021em] text-[#424245] group-hover:text-[#1d1d1f] transition-colors">
                            {option}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="col-span-12 md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.12, duration: 0.5 }}
                className="flex flex-col bg-white rounded-2xl border border-[#d2d2d7] overflow-hidden hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-shadow duration-300"
              >
                <div className="bg-[#f5f5f7] pt-[51px] pb-4 px-4 flex items-center justify-center h-[240px]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-full object-contain drop-shadow-md transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h2 className="text-[18px] leading-[22px] tracking-[0.012em] font-semibold text-[#1d1d1f] mb-1">
                    {product.name}
                  </h2>
                  <p className="text-[14px] leading-[18px] tracking-[0.022em] text-[#6e6e73] mb-4">
                    {product.chip}
                  </p>
                  <ul className="text-[14px] leading-[18px] tracking-[0.022em] text-[#424245] space-y-[8px] mb-[51px] flex-grow">
                    {product.specs.map((spec) => (
                      <li key={spec}>{spec}</li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#d2d2d7]">
                    <div className="text-[17px] leading-[21px] tracking-[0.014em] font-semibold text-[#1d1d1f]">
                      From ${product.price}
                    </div>
                    <button
                      onClick={() =>
                        addItem({
                          id: product.id,
                          name: product.name,
                          subtitle: product.chip,
                          price: product.price,
                          image: product.image,
                          shipping: 'Ships in 2-3 weeks',
                          delivery: 'Free delivery',
                        })
                      }
                      className="bg-[#0066cc] text-white text-[14px] leading-[18px] tracking-[0.022em] rounded-full px-4 py-2 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0066cc] transition-all"
                    >
                      Buy
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
