import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageHeader from '../components/ui/PageHeader';
import { FaCalendarAlt, FaMapMarkerAlt, FaUsers, FaTag, FaArrowLeft } from 'react-icons/fa';

// This would typically come from an API or shared state
const eventData = [
  {
    id: 1,
    title: "Elegant Seaside Wedding",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    date: "June 15, 2024",
    location: "Malibu, California",
    guests: "150+",
    description: "A breathtaking wedding ceremony held on the cliffs of Malibu, featuring sustainable floral arrangements and a sunset reception. We managed every aspect from the custom-built glass aisle to the gourmet coastal menu.",
    highlights: ["Custom Waterfront Setup", "Sustainable Styling", "Live String Quartet", "Ocean-to-Table Catering"],
    gallery: [
        "https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        "https://images.unsplash.com/photo-1511285560982-1351cdeb9821?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        "https://images.unsplash.com/photo-1522673607200-164883e658a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    ]
  },
  // In a real app, you'd fetch based on ID. For now, we'll default to the first one if ID matches.
];

const EventDetails = () => {
    const { id } = useParams();
    // Use the first item as a mockup or find by ID
    const event = eventData.find(e => e.id === parseInt(id)) || eventData[0];

    return (
        <div>
            <div className="relative h-[60vh] min-h-[400px]">
                <img 
                    src={event.image} 
                    alt={event.title} 
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                <div className="absolute inset-0 flex items-end">
                    <div className="container mx-auto px-6 pb-12">
                         <Link 
                            to="/events" 
                            className="inline-flex items-center text-pink-500 font-bold mb-6 hover:text-pink-400 transition-colors uppercase tracking-widest text-xs"
                        >
                            <FaArrowLeft className="mr-2" /> Back to Portfolio
                        </Link>
                        <motion.span 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="inline-block px-3 py-1 bg-pink-500/20 text-pink-500 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
                        >
                            {event.category}
                        </motion.span>
                        <motion.h1 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-4xl md:text-6xl font-bold text-white mb-4"
                        >
                            {event.title}
                        </motion.h1>
                    </div>
                </div>
            </div>

            <section className="py-20 bg-slate-950">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-16">
                        {/* Main Content */}
                        <div className="lg:w-2/3">
                            <h2 className="text-3xl font-bold text-white mb-6">About the Event</h2>
                            <p className="text-gray-400 text-lg leading-relaxed mb-10">
                                {event.description}
                            </p>

                            <h3 className="text-2xl font-bold text-white mb-6">Key Highlights</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                                {event.highlights.map((highlight, idx) => (
                                    <div key={idx} className="flex items-center bg-slate-900 p-4 rounded-xl border border-slate-800">
                                        <div className="w-2 h-2 bg-pink-500 rounded-full mr-4"></div>
                                        <span className="text-gray-300">{highlight}</span>
                                    </div>
                                ))}
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-6">Visual Journey</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {event.gallery.map((img, idx) => (
                                    <div key={idx} className="h-64 rounded-2xl overflow-hidden hover:opacity-80 transition-opacity cursor-pointer">
                                        <img src={img} alt="Gallery" className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Sidebar Info */}
                        <div className="lg:w-1/3">
                            <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 sticky top-28">
                                <h3 className="text-xl font-bold text-white mb-8 border-b border-slate-800 pb-4">Event Details</h3>
                                
                                <div className="space-y-6">
                                    <div className="flex items-center">
                                        <FaCalendarAlt className="text-pink-500 mr-4 text-xl" />
                                        <div>
                                            <p className="text-gray-500 text-xs uppercase font-bold tracking-widest">Date</p>
                                            <p className="text-white font-medium">{event.date}</p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center">
                                        <FaMapMarkerAlt className="text-pink-500 mr-4 text-xl" />
                                        <div>
                                            <p className="text-gray-500 text-xs uppercase font-bold tracking-widest">Location</p>
                                            <p className="text-white font-medium">{event.location}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center">
                                        <FaUsers className="text-pink-500 mr-4 text-xl" />
                                        <div>
                                            <p className="text-gray-500 text-xs uppercase font-bold tracking-widest">Guests</p>
                                            <p className="text-white font-medium">{event.guests}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center">
                                        <FaTag className="text-pink-500 mr-4 text-xl" />
                                        <div>
                                            <p className="text-gray-500 text-xs uppercase font-bold tracking-widest">Category</p>
                                            <p className="text-white font-medium">{event.category}</p>
                                        </div>
                                    </div>
                                </div>

                                <button className="w-full mt-10 py-4 bg-gradient-to-r from-pink-500 to-violet-500 text-white font-bold rounded-xl shadow-lg hover:shadow-pink-500/20 transition-all">
                                    Request Similar Event
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default EventDetails;
