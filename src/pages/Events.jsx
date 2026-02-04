import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../components/ui/PageHeader';
import { FaArrowRight } from 'react-icons/fa';

const portfolioItems = [
  {
    id: 1,
    title: "Elegant Seaside Wedding",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "June 2024"
  },
  {
    id: 2,
    title: "Global Tech Summit",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1544155843-580461ae0f49?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "April 2024"
  },
  {
    id: 3,
    title: "Neon Concert Night",
    category: "Concert",
    image: "https://images.unsplash.com/photo-1459749411177-2298645795c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "Mars 2024"
  },
  {
    id: 4,
    title: "Product Launch Gala",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "February 2024"
  },
  {
    id: 5,
    title: "Rustic Garden Wedding",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1519225468359-2996bc014717?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "January 2024"
  },
  {
    id: 6,
    title: "Private Rooftop Party",
    category: "Private",
    image: "https://images.unsplash.com/photo-1530103862676-de3c9a59af38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "December 2023"
  }
];

const categories = ["All", "Wedding", "Corporate", "Concert", "Private"];

const Events = () => {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredItems = activeCategory === "All" 
        ? portfolioItems 
        : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <div>
        <PageHeader 
            title="Our Portfolio" 
            subtitle="A showcase of our finest work and memorable moments."
            bgImage="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
        />

        <section className="py-20 bg-slate-950">
            <div className="container mx-auto px-6">
                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 border ${
                                activeCategory === category 
                                    ? 'bg-pink-500 border-pink-500 text-white shadow-lg shadow-pink-500/30' 
                                    : 'bg-transparent border-slate-700 text-gray-400 hover:border-pink-500/50 hover:text-white'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence>
                        {filteredItems.map((item) => (
                            <motion.div
                                layout
                                key={item.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="group relative rounded-2xl overflow-hidden cursor-pointer"
                            >
                                <img 
                                    src={item.image} 
                                    alt={item.title} 
                                    className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-100 flex flex-col justify-end p-8">
                                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        <p className="text-pink-400 text-xs font-semibold uppercase tracking-wider mb-2">{item.category} • {item.date}</p>
                                        <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                        <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300 opacity-0 group-hover:opacity-100">
                                            <span className="inline-flex items-center text-white/80 text-sm mt-2">
                                                View Project <FaArrowRight className="ml-2" />
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    </div>
  );
};

export default Events;
