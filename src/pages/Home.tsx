import { Link } from 'react-router';
import { motion } from 'framer-motion';

const categories = [
  { name: 'Mac', image: '/macbook-air.jpg' },
  { name: 'iPhone', image: '/iphone-15-pro-hero.jpg' },
  { name: 'iPad', image: '/ipad-pro.jpg' },
  { name: 'Watch', image: '/watch-series9.jpg' },
  { name: 'AirPods', image: '/airpods.jpg' },
];

const featured = [
  {
    title: 'MacBook Air 15"',
    subtitle: 'Impressively big. Impossibly thin.',
    price: 'From $1299',
    image: '/macbook-air-15.jpg',
    bg: 'bg-[#1d1d1f]',
    textColor: 'text-white',
    path: '/mac',
  },
  {
    title: 'iPad Pro',
    subtitle: 'Supercharged by M2.',
    price: 'From $799',
    image: '/ipad-pro.jpg',
    bg: 'bg-white',
    textColor: 'text-[#1d1d1f]',
    path: '#',
  },
  {
    title: 'Apple Watch Ultra',
    subtitle: 'Adventure awaits.',
    price: 'From $799',
    image: '/watch-ultra.jpg',
    bg: 'bg-[#000000]',
    textColor: 'text-white',
    path: '#',
  },
];

export default function Home() {

  return (
    <main className="flex-grow pt-12 md:pb-0 pb-[72px]">
      {/* Hero Section */}
      <section className="max-w-[980px] mx-auto px-4 md:px-5 pt-[62px] pb-[54.4px] text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-[28px] leading-[32px] tracking-[0.007em] font-semibold text-[#1d1d1f] mb-[15px]"
        >
          Store.{' '}
          <span className="text-[#6e6e73]">
            The best way to buy the products you love.
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="mt-[62px] relative w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-lg group"
        >
          <img
            src="/hero-banner.jpg"
            alt="iPhone 15 Pro"
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-5 text-left md:items-center md:text-center md:justify-center md:bg-black/30">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="text-[24px] leading-[28px] tracking-[0.009em] font-semibold text-white mb-2"
            >
              iPhone 15 Pro
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-[14.04px] leading-[20px] tracking-[0.021em] text-white/90 mb-4"
            >
              Titanium. So strong. So light. So Pro.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex gap-3 md:justify-center"
            >
              <Link
                to="/iphone"
                className="bg-white text-[#1d1d1f] text-[14px] leading-[18px] tracking-[0.022em] font-medium py-2 px-5 rounded-full hover:bg-[#f5f5f7] transition-colors focus-visible:ring-2 focus-visible:ring-[#0066cc] outline-none"
              >
                Buy
              </Link>
              <button className="bg-transparent text-white border border-white text-[14px] leading-[18px] tracking-[0.022em] font-medium py-2 px-5 rounded-full hover:bg-white/10 transition-colors focus-visible:ring-2 focus-visible:ring-[#0066cc] outline-none">
                Learn more
              </button>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Category Carousel */}
      <section className="max-w-[980px] mx-auto px-4 md:px-5 py-[54.4px] overflow-hidden">
        <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory hide-scrollbar" style={{ scrollbarWidth: 'none' }}>
          {categories.map((cat, index) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Link
                to={cat.name === 'Mac' ? '/mac' : cat.name === 'iPhone' ? '/iphone' : '#'}
                className="flex flex-col items-center min-w-[120px] snap-start group outline-none focus-visible:ring-2 focus-visible:ring-[#0066cc] rounded-xl p-2 transition-transform hover:scale-105"
              >
                <div className="w-[80px] h-[80px] bg-[#f5f5f7] rounded-full flex items-center justify-center mb-3 group-hover:bg-[#e8e8ed] transition-colors shadow-sm">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-12 h-12 object-contain mix-blend-multiply rounded-md"
                  />
                </div>
                <span className="text-[14px] leading-[18px] tracking-[0.022em] text-[#1d1d1f] group-hover:text-[#0066cc] transition-colors">
                  {cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Latest and Greatest */}
      <section className="max-w-[980px] mx-auto px-4 md:px-5 py-[62px]">
        <motion.h3
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-[19.89px] leading-[24px] tracking-[0.011em] font-semibold text-[#1d1d1f] mb-5"
        >
          The latest.{' '}
          <span className="text-[#6e6e73]">
            Take a look at what's new, right now.
          </span>
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
            >
              <Link
                to={item.path}
                className={`block group relative h-[400px] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 outline-none focus-visible:ring-2 focus-visible:ring-[#0066cc] ${item.bg}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className={`absolute inset-0 w-full h-full object-contain object-center transition-transform duration-700 ${
                    item.bg === 'bg-white' ? 'object-bottom p-4' : ''
                  } group-hover:scale-105`}
                />
                <div
                  className={`absolute top-0 left-0 w-full p-5 ${
                    item.bg === 'bg-white'
                      ? 'z-10'
                      : 'bg-gradient-to-b from-black/50 to-transparent'
                  }`}
                >
                  <h4
                    className={`text-[18px] leading-[22px] tracking-[0.012em] font-semibold ${item.textColor}`}
                  >
                    {item.title}
                  </h4>
                  <p
                    className={`text-[14.04px] leading-[20px] tracking-[0.021em] mt-1 ${
                      item.bg === 'bg-white' ? 'text-[#424245]' : 'text-white/90'
                    }`}
                  >
                    {item.subtitle}
                  </p>
                  <p
                    className={`text-[14px] leading-[18px] tracking-[0.022em] mt-2 ${
                      item.bg === 'bg-white' ? 'text-[#6e6e73]' : 'text-white/80'
                    }`}
                  >
                    {item.price}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
