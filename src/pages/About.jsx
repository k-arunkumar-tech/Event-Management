import { motion } from 'framer-motion';
import PageHeader from '../components/ui/PageHeader';
import { FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';

const teamMembers = [
  {
    name: "Alexandra Gordon",
    role: "Founder & Lead Planner",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "David Miller",
    role: "Creative Director",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Sarah Jenkins",
    role: "Operations Manager",
    image: "https://randomuser.me/api/portraits/women/33.jpg",
  },
  {
    name: "James Wilson",
    role: "Technical Lead",
    image: "https://randomuser.me/api/portraits/men/51.jpg",
  }
];

const About = () => {
  return (
    <div>
      <PageHeader 
        title="About Us" 
        subtitle="Crafting experiences that leave a lasting impression since 2012."
        bgImage="https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
      />

      {/* Our Story Section */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="md:w-1/2"
            >
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Event Team Meeting" 
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="md:w-1/2"
            >
              <h2 className="text-3xl font-bold text-white mb-6">Our Story</h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                EventMaster began with a simple vision: to transform ordinary gatherings into extraordinary experiences. What started as a small team of passionate planners has grown into a full-service event management agency, trusted by Fortune 500 companies and couples alike.
              </p>
              <p className="text-gray-400 leading-relaxed mb-6">
                We believe that every event is a unique opportunity to tell a story. Whether it's the romance of a wedding or the innovation of a product launch, we approach each project with fresh eyes and unwavering dedication.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="p-4 bg-slate-900 rounded-lg border-l-4 border-pink-500">
                    <h4 className="text-white font-bold text-lg mb-1">Our Mission</h4>
                    <p className="text-gray-400 text-sm">To deliver flawless execution and creative excellence in every event we manage.</p>
                </div>
                <div className="p-4 bg-slate-900 rounded-lg border-l-4 border-violet-500">
                    <h4 className="text-white font-bold text-lg mb-1">Our Vision</h4>
                    <p className="text-gray-400 text-sm">To be the global leader in experiential event marketing and luxury weddings.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-6">
            <div className="text-center mb-16">
                <span className="text-pink-500 font-semibold tracking-wider text-sm">MEET THE EXPERTS</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
                    Our Dedicated Team
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {teamMembers.map((member, index) => (
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="group bg-slate-800 rounded-2xl overflow-hidden relative"
                    >
                        <div className="overflow-hidden">
                            <img 
                                src={member.image} 
                                alt={member.name} 
                                className="w-full h-80 object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                            />
                        </div>
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                            <h3 className="text-xl font-bold text-white">{member.name}</h3>
                            <p className="text-pink-400 text-sm mb-4">{member.role}</p>
                            <div className="flex space-x-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                <a href="#" className="text-white hover:text-pink-500 transition-colors"><FaLinkedin /></a>
                                <a href="#" className="text-white hover:text-pink-500 transition-colors"><FaTwitter /></a>
                                <a href="#" className="text-white hover:text-pink-500 transition-colors"><FaInstagram /></a>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>
    </div>
  );
};

export default About;
