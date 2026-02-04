import { motion } from 'framer-motion';
import PageHeader from '../components/ui/PageHeader';
import { FaStar, FaQuoteRight } from 'react-icons/fa';

const testimonials = [
  {
    name: "Samantha Wright",
    role: "Bride",
    image: "https://randomuser.me/api/portraits/women/12.jpg",
    rating: 5,
    content: "The wedding of our dreams was made possible by EventMaster. Their attention to detail and ability to handle unexpected weather changes was simply impressive.",
    event: "Beach Wedding, Bali"
  },
  {
    name: "Robert Hammond",
    role: "CMO, VentureSoft",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    rating: 5,
    content: "Our anniversary gala was flawless. The production quality, the timing of the presentations, and the decor exceeded everything we've done in previous years.",
    event: "Company Anniversary Gala"
  },
  {
    name: "Elena Rodriguez",
    role: "Private Client",
    image: "https://randomuser.me/api/portraits/women/33.jpg",
    rating: 5,
    content: "I've used several event planners in the past, but none have the creative vision that this team possesses. They truly turn ideas into reality.",
    event: "50th Birthday Party"
  },
  {
    name: "Thomas Chen",
    role: "Project Manager",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    rating: 4,
    content: "Great communication and very professional. They took care of everything from permitting to catering. Highly recommended for corporate events.",
    event: "Industry Conference 2024"
  },
  {
    name: "Jessica Taylor",
    role: "Social Chair",
    image: "https://randomuser.me/api/portraits/women/67.jpg",
    rating: 5,
    content: "The level of creativity they brought to our non-profit fundraiser helped us exceed our donation goals by 40%. Simply outstanding!",
    event: "Charity Auction Night"
  },
  {
    name: "Marcus Aurelius",
    role: "Opera House Manager",
    image: "https://randomuser.me/api/portraits/men/78.jpg",
    rating: 5,
    content: "Technically proficient and artistically gifted. They managed our complex stage setup with remarkable ease.",
    event: "Spring Concert Series"
  }
];

const Rating = ({ stars }) => {
    return (
        <div className="flex gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
                <FaStar key={i} className={i < stars ? "text-yellow-500" : "text-slate-700"} />
            ))}
        </div>
    );
};

const Testimonials = () => {
    return (
        <div>
            <PageHeader 
                title="Client Stories" 
                subtitle="The real measure of our success is the happiness of our clients. Here is what they have to say."
                bgImage="https://images.unsplash.com/photo-1544155843-580461ae0f49?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            />

            <section className="py-20 bg-slate-950">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-slate-900 p-8 rounded-3xl border border-slate-800 relative group hover:border-pink-500/30 transition-all duration-300"
                            >
                                <div className="absolute top-8 right-8 text-slate-800 group-hover:text-pink-500/10 transition-colors">
                                    <FaQuoteRight size={40} />
                                </div>
                                
                                <Rating stars={item.rating} />
                                
                                <p className="text-gray-300 mb-8 leading-relaxed italic">
                                    "{item.content}"
                                </p>

                                <div className="flex items-center mt-auto border-t border-slate-800 pt-6">
                                    <img 
                                        src={item.image} 
                                        alt={item.name} 
                                        className="w-14 h-14 rounded-full mr-4 border-2 border-slate-800 group-hover:border-pink-500 transition-colors"
                                    />
                                    <div>
                                        <h4 className="text-white font-bold leading-none mb-1">{item.name}</h4>
                                        <p className="text-pink-500 text-xs font-semibold mb-1 uppercase tracking-tight">{item.role}</p>
                                        <p className="text-gray-500 text-[10px] uppercase tracking-widest">{item.event}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to action section at the bottom */}
            <section className="py-16 bg-slate-900 border-t border-slate-800">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Want to be our next success story?</h2>
                    <p className="text-gray-400 mb-8 max-w-xl mx-auto">Join hundreds of satisfied clients who trusted us with their most important moments.</p>
                    <button className="px-8 py-3 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-full transition-all shadow-lg shadow-pink-500/20">
                        Start Planning Now
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Testimonials;
