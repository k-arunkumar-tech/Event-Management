import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const events = [
  {
    id: 1,
    title: "Luxury Beach Wedding",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Tech Summit 2025",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Summer Music Festival",
    category: "Concert",
    image: "https://images.unsplash.com/photo-1459749411177-2298645795c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

const EventCard = ({ title, category, image, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      viewport={{ once: true }}
      className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer"
    >
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
        <span className="text-pink-500 font-medium text-sm mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">{category}</span>
        <h3 className="text-2xl font-bold text-white mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-150">{title}</h3>
        <Link 
          to="/events" 
          className="inline-flex items-center text-white/80 hover:text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-200"
        >
          View Details <FaArrowRight className="ml-2" />
        </Link>
      </div>
      {/* Permanent Overlay for better text readability if user doesn't hover ? No, request says hover overlay */}
      <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent group-hover:opacity-0 transition-opacity duration-300">
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        <p className="text-pink-400 text-sm mt-1">{category}</p>
      </div>
    </motion.div>
  );
};

const FeaturedEvents = () => {
  return (
    <section className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
             <span className="text-pink-500 font-semibold tracking-wider text-sm">RECENT WORKS</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
              Featured Events
            </h2>
          </div>
          <Link 
            to="/events" 
            className="hidden md:inline-flex items-center text-gray-300 hover:text-white transition-colors mt-4 md:mt-0"
          >
            Vew All Projects <FaArrowRight className="ml-2" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <EventCard key={event.id} {...event} index={index} />
          ))}
        </div>

        <div className="md:hidden mt-8 text-center">
           <Link 
            to="/events" 
            className="inline-flex items-center text-gray-300 hover:text-white transition-colors"
          >
            Vew All Projects <FaArrowRight className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedEvents;
