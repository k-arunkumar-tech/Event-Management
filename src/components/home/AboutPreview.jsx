import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

const StatItem = ({ number, label }) => {
  return (
    <div className="text-center">
      <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">{number}</h3>
      <p className="text-gray-400 text-sm uppercase tracking-wider">{label}</p>
    </div>
  );
};

const AboutPreview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 bg-slate-900 border-b border-slate-800" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4 mt-8">
              <img 
                src="https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Wedding Event" 
                className="rounded-2xl shadow-xl w-full h-64 object-cover hover:scale-[1.02] transition-transform duration-500"
              />
              <img 
                src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Corporate Event" 
                className="rounded-2xl shadow-xl w-full h-48 object-cover hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
            <div className="space-y-4">
              <img 
                src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Concert" 
                className="rounded-2xl shadow-xl w-full h-48 object-cover hover:scale-[1.02] transition-transform duration-500"
              />
              <img 
                src="https://images.unsplash.com/photo-1544155843-580461ae0f49?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Party" 
                className="rounded-2xl shadow-xl w-full h-64 object-cover hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-pink-500 font-semibold tracking-wider text-sm">WHO WE ARE</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6">
              We Plan Events That <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500">Create History</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              With over a decade of experience in the event management industry, we have mastered the art of curating unforgettable experiences. Whether it's a dream wedding, a corporate gala, or a private celebration, our team handles every detail with precision and passion.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              Our mission is to take the stress out of planning so you can enjoy every moment. We believe that every event tells a story, and we are here to help you write yours.
            </p>

            <div className="grid grid-cols-3 gap-6 mb-8 border-t border-slate-800 pt-8">
              <StatItem number="10+" label="Years" />
              <StatItem number="500+" label="Events" />
              <StatItem number="1k+" label="Clients" />
            </div>

            <Link 
              to="/about"
              className="inline-flex items-center text-pink-500 font-semibold hover:text-pink-400 transition-colors group"
            >
              Read Our Story 
              <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
