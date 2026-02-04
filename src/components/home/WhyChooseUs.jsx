import { motion } from 'framer-motion';
import { FaUserTie, FaRegLightbulb, FaHandshake, FaHeadset } from 'react-icons/fa';

const features = [
  {
    icon: <FaUserTie />,
    title: "Expert Team",
    description: "Our dedicated professionals bring years of experience to ensure your event runs smoothly."
  },
  {
    icon: <FaRegLightbulb />,
    title: "Innovative Ideas",
    description: "We bring fresh, creative concepts to table, making your event valid, unique and memorable."
  },
  {
    icon: <FaHandshake />,
    title: "Budget Friendly",
    description: "We work within your budget without compromising on quality or style."
  },
  {
    icon: <FaHeadset />,
    title: "24/7 Support",
    description: "We are always available to answer your questions and address your concerns."
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <span className="text-pink-500 font-semibold tracking-wider text-sm">WHY CHOOSE US</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6">
              Making Your Events <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500">
                Spectacular & Stress-Free
              </span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-8">
              We understand that every event is unique and requires a personal touch. That's why we dedicate ourselves to understanding your specific needs and delivering results that exceed expectations.
            </p>
            <div className="relative">
                <img 
                    src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Event Planning" 
                    className="rounded-2xl shadow-2xl relative z-10"
                />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-pink-500/20 rounded-full blur-2xl z-0"></div>
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-violet-500/20 rounded-full blur-2xl z-0"></div>
            </div>
          </motion.div>

          <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-pink-500/30 transition-colors"
              >
                <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-pink-500 text-xl mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
