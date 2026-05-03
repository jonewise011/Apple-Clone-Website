import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Truck, Store } from 'lucide-react';
import { useCart } from '../context/CartContext';

const iphoneImages = [
  '/iphone-15-pro-hero.jpg',
  '/iphone-side.jpg',
  '/iphone-back.jpg',
  '/iphone-closeup.jpg',
];

const models = [
  { name: 'iPhone 15 Pro', display: '6.1-inch display', price: 999, monthly: '41.62/mo.' },
  { name: 'iPhone 15 Pro Max', display: '6.7-inch display', price: 1199, monthly: '49.95/mo.' },
];

const colors = [
  { name: 'Natural Titanium', hex: '#c2bdba' },
  { name: 'Blue Titanium', hex: '#46454a' },
  { name: 'White Titanium', hex: '#f2f1ef' },
  { name: 'Black Titanium', hex: '#3d3c3a' },
];

const storages = [
  { size: '128GB', price: 999, monthly: '41.62/mo.' },
  { size: '256GB', price: 1099, monthly: '45.79/mo.' },
  { size: '512GB', price: 1299, monthly: '54.12/mo.' },
  { size: '1TB', price: 1499, monthly: '62.45/mo.' },
];

const whyApple = [
  {
    icon: CreditCard,
    title: 'Pay over time, interest-free.',
    desc: 'When you choose to check out with Apple Card Monthly Installments.',
  },
  {
    icon: Truck,
    title: 'Get flexible delivery and pickup.',
    desc: 'Choose free delivery or pickup at your Apple Store.',
  },
  {
    icon: Store,
    title: 'Shop with a Specialist.',
    desc: "Whether you shop in a store or online, our Specialists can help you buy the product that's right for you.",
  },
];

export default function Product() {
  const { addItem } = useCart();
  const [selectedModel, setSelectedModel] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedStorage, setSelectedStorage] = useState(0);
  const [mainImage, setMainImage] = useState(0);

  const currentPrice = storages[selectedStorage].price + (selectedModel === 1 ? 200 : 0);

  return (
    <main className="flex-grow pt-12 pb-8 md:pb-0">
      <div className="max-w-[980px] mx-auto px-4 pt-[48px] pb-[62px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Product Gallery */}
          <div className="md:col-span-7 flex flex-col gap-[9.6px] md:sticky md:top-[80px] md:h-fit">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-[#f5f5f7] rounded-2xl overflow-hidden aspect-square flex items-center justify-center p-4"
            >
              <motion.img
                key={mainImage}
                initial={{ opacity: 0.6 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                src={iphoneImages[mainImage]}
                alt="iPhone 15 Pro"
                className="w-full h-full object-contain"
              />
            </motion.div>
            <div className="grid grid-cols-4 gap-[8px]">
              {iphoneImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setMainImage(i)}
                  className={`bg-[#f5f5f7] rounded-xl overflow-hidden aspect-square flex items-center justify-center cursor-pointer border-2 transition-all duration-200 ${
                    mainImage === i
                      ? 'border-[#0066cc]'
                      : 'border-transparent hover:border-[#d2d2d7]'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-contain p-2" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="md:col-span-5 flex flex-col gap-[51px] mt-5 md:mt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col gap-[8px] pb-4 border-b border-[#d2d2d7]"
            >
              <span className="text-[#0066cc] text-[12px] leading-[16px] tracking-[0.031em] font-medium uppercase">
                New
              </span>
              <h1 className="text-[24px] leading-[28px] tracking-[0.009em] font-semibold text-[#1d1d1f]">
                Buy iPhone 15 Pro
              </h1>
              <p className="text-[14.04px] leading-[20px] tracking-[0.021em] text-[#424245] mt-1">
                From ${models[selectedModel].price} or ${models[selectedModel].monthly} for 24 mo.*
              </p>
            </motion.div>

            {/* Model Selection */}
            <div className="flex flex-col gap-[9.6px]">
              <h2 className="text-[17px] leading-[21px] tracking-[0.014em] font-semibold text-[#1d1d1f]">
                Model.{' '}
                <span className="text-[#6e6e73] font-normal">Which is best for you?</span>
              </h2>
              {models.map((model, i) => (
                <button
                  key={model.name}
                  onClick={() => setSelectedModel(i)}
                  className={`flex items-center justify-between p-4 rounded-xl border bg-white text-left transition-all cursor-pointer ${
                    selectedModel === i
                      ? 'border-[#0066cc] ring-2 ring-[#0066cc] ring-offset-2'
                      : 'border-[#d2d2d7] hover:border-[#1d1d1f]'
                  }`}
                >
                  <div className="flex flex-col">
                    <span className="text-[17px] leading-[21px] tracking-[0.014em] font-semibold text-[#1d1d1f]">
                      {model.name}
                    </span>
                    <span className="text-[14px] leading-[18px] tracking-[0.022em] text-[#6e6e73]">
                      {model.display}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[14.04px] leading-[20px] tracking-[0.021em] text-[#1d1d1f]">
                      From ${model.price}
                    </span>
                    <br />
                    <span className="text-[14px] leading-[18px] tracking-[0.022em] text-[#6e6e73]">
                      or ${model.monthly} for 24 mo.*
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Color Selection */}
            <div className="flex flex-col gap-[9.6px]">
              <h2 className="text-[17px] leading-[21px] tracking-[0.014em] font-semibold text-[#1d1d1f]">
                Color.{' '}
                <span className="text-[#6e6e73] font-normal">Pick your favorite.</span>
              </h2>
              <p className="text-[14.04px] leading-[20px] tracking-[0.021em] text-[#1d1d1f] font-medium">
                Color -{' '}
                <span className="text-[#424245] font-normal">{colors[selectedColor].name}</span>
              </p>
              <div className="flex gap-[9.6px] mt-2">
                {colors.map((color, i) => (
                  <button
                    key={color.name}
                    aria-label={color.name}
                    onClick={() => setSelectedColor(i)}
                    className={`w-10 h-10 rounded-full outline-none cursor-pointer transition-all ${
                      selectedColor === i
                        ? 'ring-2 ring-offset-2 ring-[#0066cc] scale-110'
                        : 'border border-[#d2d2d7] hover:border-[#1d1d1f]'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Storage Selection */}
            <div className="flex flex-col gap-[9.6px]">
              <h2 className="text-[17px] leading-[21px] tracking-[0.014em] font-semibold text-[#1d1d1f]">
                Storage.{' '}
                <span className="text-[#6e6e73] font-normal">How much space do you need?</span>
              </h2>
              <div className="grid grid-cols-2 gap-[9.6px]">
                {storages.map((storage, i) => (
                  <button
                    key={storage.size}
                    onClick={() => setSelectedStorage(i)}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border bg-white text-center transition-all cursor-pointer ${
                      selectedStorage === i
                        ? 'border-[#0066cc] ring-2 ring-[#0066cc] ring-offset-2'
                        : 'border-[#d2d2d7] hover:border-[#1d1d1f]'
                    }`}
                  >
                    <span className="text-[18px] leading-[22px] tracking-[0.012em] font-semibold text-[#1d1d1f] mb-1">
                      {storage.size}
                    </span>
                    <span className="text-[14px] leading-[18px] tracking-[0.022em] text-[#424245]">
                      From ${storage.price + (selectedModel === 1 ? 200 : 0)}
                    </span>
                    <span className="text-[14px] leading-[18px] tracking-[0.022em] text-[#6e6e73]">
                      or ${storage.monthly} for 24 mo.*
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Trade In */}
            <div className="flex flex-col gap-[9.6px] p-4 rounded-xl bg-[#f5f5f7] border border-[#d2d2d7]">
              <div className="flex justify-between items-start">
                <div className="flex flex-col">
                  <span className="text-[17px] leading-[21px] tracking-[0.014em] font-semibold text-[#1d1d1f]">
                    Apple Trade In
                  </span>
                  <span className="text-[14.04px] leading-[20px] tracking-[0.021em] text-[#424245] mt-1">
                    Get $40-$650 credit toward your new iPhone.
                  </span>
                </div>
                <CreditCard className="text-[#0066cc]" size={24} />
              </div>
              <button className="mt-2 text-[#0066cc] text-[14.04px] leading-[20px] tracking-[0.021em] text-left hover:underline">
                See how it works
              </button>
            </div>

            {/* Add to Bag */}
            <div className="mt-4 p-4 bg-[#f5f5f7] rounded-xl flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-[17px] leading-[21px] tracking-[0.014em] font-semibold text-[#1d1d1f]">
                  {models[selectedModel].name} {storages[selectedStorage].size} {colors[selectedColor].name}
                </span>
                <span className="text-[18px] leading-[22px] tracking-[0.012em] font-semibold text-[#1d1d1f]">
                  ${currentPrice}.00
                </span>
              </div>
              <p className="text-[14px] leading-[18px] tracking-[0.022em] text-[#424245]">
                Pay 0% APR for 24 months with Apple Card.
              </p>
              <button
                onClick={() =>
                  addItem({
                    id: `iphone-15-pro-${storages[selectedStorage].size}-${colors[selectedColor].name.toLowerCase().replace(' ', '-')}`,
                    name: `${models[selectedModel].name} ${storages[selectedStorage].size} ${colors[selectedColor].name}`,
                    subtitle: 'Pay in full or pay over time with Apple Card.',
                    price: currentPrice,
                    image: iphoneImages[0],
                    shipping: 'Ships in 1-2 weeks',
                    delivery: 'Free delivery',
                  })
                }
                className="w-full bg-[#0066cc] text-white text-[17px] leading-[21px] tracking-[0.014em] font-semibold py-3 px-6 rounded-xl hover:bg-[#0055aa] transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0066cc] outline-none active:scale-[0.98]"
              >
                Add to Bag
              </button>
              <div className="flex justify-center gap-[9.6px] mt-2">
                <div className="flex items-center gap-1 text-[#424245] text-[14px] leading-[18px] tracking-[0.022em]">
                  <Truck size={18} />
                  <span>Free delivery</span>
                </div>
                <div className="flex items-center gap-1 text-[#424245] text-[14px] leading-[18px] tracking-[0.022em]">
                  <Store size={18} />
                  <span>Pickup available</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Why Apple */}
        <div className="mt-[62px]">
          <h3 className="text-[19.89px] leading-[24px] tracking-[0.011em] font-semibold text-[#1d1d1f] text-center mb-[51px]">
            Why Apple is the best place to buy.
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[15px]">
            {whyApple.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  className="flex flex-col items-center text-center p-4 bg-white rounded-xl border border-[#d2d2d7]"
                >
                  <Icon className="text-[#0066cc] mb-[9.6px]" size={40} strokeWidth={1.5} />
                  <h4 className="text-[17px] leading-[21px] tracking-[0.014em] font-semibold text-[#1d1d1f] mb-2">
                    {item.title}
                  </h4>
                  <p className="text-[14px] leading-[18px] tracking-[0.022em] text-[#424245]">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
