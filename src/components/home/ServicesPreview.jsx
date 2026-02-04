import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaGlassCheers, FaBriefcase, FaBirthdayCake, FaMicrophoneAlt, FaRing, FaRocket } from 'react-icons/fa';

const services = [
  {
    icon: <FaRing className="text-4xl text-pink-500" />,
    title: "Wedding Planning",
    description: "From venue selection to decor, we make your big day a fairytale come true."
  },
  {
    icon: <FaBriefcase className="text-4xl text-violet-500" />,
    title: "Corporate Events",
    description: "Professional conferences, seminars, and product launches that make an impact."
  },
  {
    icon: <FaBirthdayCake className="text-4xl text-yellow-500" />,
    title: "Birthday Parties",
    description: "Fun and excitement for all ages, with themed decorations and entertainment."
  },
  {
    icon: <FaRocket className="text-4xl text-red-500" />,
    title: "Product Launches",
    description: "Unveil your new product with style, ensuring maximum engagement and buzz."
  },
  {
    icon: <FaMicrophoneAlt className="text-4xl text-blue-500" />,
    title: "Concerts & Shows",
    description: "High-energy stage shows with top-notch sound, lighting, and production."
  },
  {
    icon: <FaGlassCheers className="text-4xl text-green-500" />,
    title: "Private Parties",
    description: "Exclusive gatherings tailored to your preferences for an intimate experience."
  }
];

const ServiceCard = ({ icon, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-pink-500/50 hover:bg-slate-800 transition-all duration-300 group cursor-pointer"
    >
      <div className="bg-slate-900 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-pink-400 transition-colors">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
};

const ServicesPreview = () => {
  return (
    <section className="py-20 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-pink-500 font-semibold tracking-wider text-sm">OUR EXPERTISE</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            Services We Provide
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-violet-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} index={index} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/services"
            className="inline-block px-8 py-3 rounded-full border border-gray-600 text-white font-medium hover:border-pink-500 hover:text-pink-500 hover:bg-slate-900 transition-all duration-300"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
