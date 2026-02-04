import { motion } from 'framer-motion';
import PageHeader from '../components/ui/PageHeader';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
    return (
        <div>
            <PageHeader 
                title="Get in Touch" 
                subtitle="We'd love to hear from you. Let's start planning your event."
                bgImage="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            />

            <section className="py-20 bg-slate-950">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-16">
                        {/* Contact Info */}
                        <motion.div 
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="lg:w-1/3 space-y-8"
                        >
                            <h2 className="text-3xl font-bold text-white mb-6">Contact Information</h2>
                            <p className="text-gray-400 mb-8">
                                Whether you have a question about features, pricing, or anything else, our team is ready to answer all your questions.
                            </p>

                            <div className="flex items-start">
                                <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-pink-500 text-xl mr-4 shrink-0">
                                    <FaMapMarkerAlt />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-lg">Our Location</h4>
                                    <p className="text-gray-400">123 Event Street, Creative City, Suite 100, ST 10001</p>
                                </div>
                            </div>
                            
                            <div className="flex items-start">
                                <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-pink-500 text-xl mr-4 shrink-0">
                                    <FaPhoneAlt />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-lg">Phone Number</h4>
                                    <p className="text-gray-400">+1 (555) 123-4567</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-pink-500 text-xl mr-4 shrink-0">
                                    <FaEnvelope />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-lg">Email Address</h4>
                                    <p className="text-gray-400">hello@eventmaster.com</p>
                                </div>
                            </div>

                            {/* Google Map Placeholder */}
                            <div className="w-full h-64 bg-slate-800 rounded-2xl overflow-hidden shadow-lg mt-8 relative">
                                <iframe 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.9873196845941!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes+Square!5e0!3m2!1sen!2sus!4v1510525641307" 
                                    width="100%" 
                                    height="100%" 
                                    frameBorder="0" 
                                    style={{ border: 0 }} 
                                    allowFullScreen="" 
                                    aria-hidden="false" 
                                    tabIndex="0"
                                    title="Map"
                                    className="filter grayscale opacity-70 hover:opacity-100 transition-all duration-500"
                                ></iframe>
                            </div>
                        </motion.div>

                        {/* Contact Form */}
                        <motion.div 
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="lg:w-2/3 bg-slate-900 p-8 md:p-12 rounded-3xl border border-slate-800 shadow-xl"
                        >
                            <h2 className="text-3xl font-bold text-white mb-6">Send Us a Message</h2>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-400 text-sm font-medium mb-2">First Name</label>
                                        <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition-colors" placeholder="John" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-400 text-sm font-medium mb-2">Last Name</label>
                                        <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition-colors" placeholder="Doe" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-400 text-sm font-medium mb-2">Email</label>
                                        <input type="email" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition-colors" placeholder="john@example.com" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-400 text-sm font-medium mb-2">Phone</label>
                                        <input type="tel" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition-colors" placeholder="+1 (555) 000-0000" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-400 text-sm font-medium mb-2">Subject</label>
                                    <select className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition-colors">
                                        <option>General Inquiry</option>
                                        <option>Wedding Planning</option>
                                        <option>Corporate Event</option>
                                        <option>Career</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-400 text-sm font-medium mb-2">Message</label>
                                    <textarea rows="4" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition-colors" placeholder="Tell us about your event details..."></textarea>
                                </div>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full bg-gradient-to-r from-pink-500 to-violet-500 text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-pink-500/25 transition-all"
                                >
                                    Send Message
                                </motion.button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
