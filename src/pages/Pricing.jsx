import { motion } from 'framer-motion';
import PageHeader from '../components/ui/PageHeader';
import { FaCheck } from 'react-icons/fa';

const pricingPlans = [
  {
    name: "Standard",
    price: "499",
    description: "Perfect for small private gatherings and birthdays.",
    features: [
      "Event Consultation",
      "Venue Selection",
      "Basic Decor",
      "Catering Coordination",
      "4 Hours On-site Support"
    ],
    popular: false,
    color: "slate"
  },
  {
    name: "Premium",
    price: "999",
    description: "The most popular choice for weddings and milestones.",
    features: [
      "Full Concept Design",
      "Advanced Decoration",
      "Photography & Video",
      "Guest Management",
      "10 Hours On-site Support",
      "Social Media Coverage"
    ],
    popular: true,
    color: "pink"
  },
  {
    name: "Luxury",
    price: "2499",
    description: "Ultimate luxury for high-end corporate events & galas.",
    features: [
      "VIP Concierge Service",
      "Celebrity Coordination",
      "Full Production Team",
      "Travel & Accommodation",
      "Unlimited Support",
      "Post-Event Analytics"
    ],
    popular: false,
    color: "violet"
  }
];

const Pricing = () => {
    return (
        <div>
            <PageHeader 
                title="Our Packages" 
                subtitle="Transparent pricing for extraordinary experiences. Choose a plan that fits your vision."
                bgImage="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            />

            <section className="py-20 bg-slate-950">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {pricingPlans.map((plan, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                whileHover={{ scale: 1.05 }}
                                className={`relative bg-slate-900 rounded-3xl p-8 border ${
                                    plan.popular ? 'border-pink-500 shadow-2xl shadow-pink-500/20' : 'border-slate-800'
                                } flex flex-col`}
                            >
                                {plan.popular && (
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-pink-500 to-violet-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest">
                                        Most Popular
                                    </div>
                                )}
                                
                                <div className="mb-8">
                                    <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                                    <p className="text-gray-400 text-sm">{plan.description}</p>
                                </div>

                                <div className="mb-8 flex items-baseline">
                                    <span className="text-4xl font-bold text-white">$</span>
                                    <span className="text-6xl font-bold text-white">{plan.price}</span>
                                    <span className="text-gray-400 ml-2">/ event</span>
                                </div>

                                <ul className="space-y-4 mb-10 flex-grow">
                                    {plan.features.map((feature, fIndex) => (
                                        <li key={fIndex} className="flex items-center text-gray-300">
                                            <FaCheck className={`mr-3 ${plan.popular ? 'text-pink-500' : 'text-slate-500'}`} />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <button 
                                    className={`w-full py-4 rounded-xl font-bold transition-all duration-300 ${
                                        plan.popular 
                                            ? 'bg-gradient-to-r from-pink-500 to-violet-500 text-white shadow-lg hover:shadow-pink-500/40' 
                                            : 'bg-slate-800 text-white hover:bg-slate-700 border border-slate-700'
                                    }`}
                                >
                                    Select Package
                                </button>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-20 text-center">
                        <p className="text-gray-400 mb-6">Need a custom solution for a large-scale event?</p>
                        <button className="text-pink-500 font-bold hover:text-pink-400 transition-colors border-b border-pink-500/30 pb-1">
                            Contact our custom events team
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Pricing;
