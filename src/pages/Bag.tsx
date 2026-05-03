import { motion } from 'framer-motion';
import { Package } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Bag() {
  const { items, removeItem, updateQuantity, subtotal } = useCart();

  return (
    <main className="flex-grow pt-12 pb-8 md:pb-0">
      <div className="max-w-[980px] mx-auto px-4 md:px-5 pt-[48px] pb-[62px]">
        <motion.header
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-[62px] text-center md:text-left border-b border-[#d2d2d7] pb-5"
        >
          <h1 className="text-[28px] leading-[32px] tracking-[0.007em] font-semibold text-[#1d1d1f]">
            Your Bag total is ${subtotal.toLocaleString()}.00.
          </h1>
          <p className="text-[14.04px] leading-[20px] tracking-[0.021em] text-[#6e6e73] mt-2">
            Free delivery and free returns.
          </p>
          <div className="mt-5 flex flex-col sm:flex-row gap-[15px] justify-center md:justify-start">
            <button className="bg-[#0066cc] text-white text-[14.04px] leading-[20px] tracking-[0.021em] px-5 py-3 rounded-full hover:bg-opacity-90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0066cc]">
              Check Out
            </button>
          </div>
        </motion.header>

        {/* Bag Items */}
        <div className="flex flex-col gap-[62px]">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex flex-col md:flex-row gap-[15px] border-b border-[#d2d2d7] pb-[62px]"
            >
              <div className="w-full md:w-1/4 flex justify-center md:justify-start">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-48 h-auto object-contain"
                />
              </div>
              <div className="w-full md:w-3/4 flex flex-col justify-between">
                <div className="flex flex-col md:flex-row justify-between gap-[15px]">
                  <div>
                    <h2 className="text-[18px] leading-[22px] tracking-[0.012em] font-semibold text-[#1d1d1f]">
                      {item.name}
                    </h2>
                    {item.subtitle && (
                      <p className="text-[14.04px] leading-[20px] tracking-[0.021em] text-[#6e6e73] mt-1">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-[8px]">
                    <select
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                      className="border border-[#d2d2d7] rounded-md px-2 py-1 text-[14.04px] leading-[20px] tracking-[0.021em] text-[#1d1d1f] focus:border-[#0066cc] focus:ring-1 focus:ring-[#0066cc] outline-none bg-transparent"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                    <span className="text-[17px] leading-[21px] tracking-[0.014em] font-semibold text-[#1d1d1f]">
                      ${(item.price * item.quantity).toLocaleString()}.00
                    </span>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-[14px] leading-[18px] tracking-[0.022em] text-[#0066cc] hover:underline mt-2"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="mt-5 flex flex-col gap-[8px] border-t border-dashed border-[#d2d2d7] pt-4">
                  <div className="flex items-start gap-[8px] text-[#1d1d1f]">
                    <Package className="text-[#424245] mt-0.5" size={20} />
                    <div>
                      <p className="text-[17px] leading-[21px] tracking-[0.014em] font-semibold text-[#1d1d1f]">
                        {item.shipping}
                      </p>
                      <p className="text-[14px] leading-[18px] tracking-[0.022em] text-[#6e6e73]">
                        {item.delivery}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-[62px] max-w-md ml-auto">
          <div className="flex justify-between py-2 border-b border-[#d2d2d7] text-[14.04px] leading-[20px] tracking-[0.021em]">
            <span className="text-[#1d1d1f]">Subtotal</span>
            <span className="text-[#1d1d1f]">${subtotal.toLocaleString()}.00</span>
          </div>
          <div className="flex justify-between py-2 border-b border-[#d2d2d7] text-[14.04px] leading-[20px] tracking-[0.021em]">
            <span className="text-[#1d1d1f]">Shipping</span>
            <span className="text-[#1d1d1f]">FREE</span>
          </div>
          <div className="flex justify-between py-4 text-[18px] leading-[22px] tracking-[0.012em] font-semibold text-[#1d1d1f]">
            <span>Total</span>
            <span>${subtotal.toLocaleString()}.00</span>
          </div>
          <div className="mt-5 flex flex-col gap-[15px]">
            <button className="w-full bg-[#0066cc] text-white text-[14.04px] leading-[20px] tracking-[0.021em] px-5 py-4 rounded-xl hover:bg-opacity-90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0066cc] font-semibold active:scale-[0.98]">
              Check Out
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
