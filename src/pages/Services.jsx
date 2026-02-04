import { motion } from 'framer-motion';
import PageHeader from '../components/ui/PageHeader';
import { FaGlassCheers, FaBriefcase, FaBirthdayCake, FaMicrophoneAlt, FaRing, FaRocket, FaMusic, FaCameraRetro } from 'react-icons/fa';

const servicesList = [
  {
    icon: <FaRing />,
    title: "Wedding Events",
    image: "https://images.unsplash.com/photo-1511285560982-1351cdeb9821?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Your wedding day should be nothing short of perfection. We handle everything from venue scouting to day-of coordination, ensuring a seamless and magical experience."
  },
  {
    icon: <FaBriefcase />,
    title: "Corporate Events",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "We create professional environments that foster networking and innovation. From large-scale conferences to executive retreats, we mean business."
  },
  {
    icon: <FaBirthdayCake />,
    title: "Birthday Parties",
    image: "https://images.unsplash.com/photo-1530103862676-de3c9a59af38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Celebrate another trip around the sun in style. We curate custom themes, entertainment, and catering for all ages."
  },
  {
    icon: <FaRocket />,
    title: "Product Launch",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Make a bold statement with your new product. We design launch events that generate buzz, media coverage, and customer engagement."
  },
  {
    icon: <FaMicrophoneAlt />,
    title: "Concerts & Stage Shows",
    image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Full-scale production management for live performances. Sound, lighting, logistics, and artist management – we handle it all."
  },
  {
    icon: <FaGlassCheers />,
    title: "Social Gatherings",
    image: "https://images.unsplash.com/photo-1514525253440-b393452e3383?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Dinners, cocktail parties, and reunions. We create intimate atmospheres perfect for connecting with friends and family."
  }
];

const Services = () => {
    return (
        <div>
             <PageHeader 
                title="Our Services" 
                subtitle="Comprehensive event solutions tailored to your unique needs."
                bgImage="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            />

            <section className="py-20 bg-slate-950">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 gap-12">
                        {servicesList.map((service, index) => (
                            <motion.div 
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                viewport={{ once: true, margin: "-50px" }}
                                className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} bg-slate-900 rounded-3xl overflow-hidden shadow-xl border border-slate-800 hover:border-pink-500/30 transition-colors`}
                            >
                                <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
                                    <img 
                                        src={service.image} 
                                        alt={service.title} 
                                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                                    />
                                </div>
                                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                                    <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-pink-500 text-2xl mb-6 shadow-lg">
                                        {service.icon}
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{service.title}</h3>
                                    <p className="text-gray-400 leading-relaxed text-lg mb-6">
                                        {service.description}
                                    </p>
                                    <button className="self-start px-6 py-2 border border-pink-500 text-pink-500 rounded-full hover:bg-pink-500 hover:text-white transition-all duration-300">
                                        Learn More
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
