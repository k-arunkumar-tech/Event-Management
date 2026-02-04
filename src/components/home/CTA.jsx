import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CTA = () => {
    return (
        <section className="py-20 relative overflow-hidden flex items-center justify-center">
            {/* Background with Overlay */}
            <div 
                className="absolute inset-0 z-0 bg-cover bg-center bg-fixed"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1519225468359-2996bc014717?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
                }}
            >
                <div className="absolute inset-0 bg-pink-900/90 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-black/50"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.h2 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold text-white mb-6"
                >
                    Ready to Create an Unforgettable Event?
                </motion.h2>
                <motion.p 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto"
                >
                    Let's discuss your vision and make it a reality. Contact us today for a free consultation.
                </motion.p>
                <motion.div
                     initial={{ opacity: 0, scale: 0.9 }}
                     whileInView={{ opacity: 1, scale: 1 }}
                     transition={{ duration: 0.5, delay: 0.4 }}
                     viewport={{ once: true }}
                >
                    <Link 
                        to="/contact" 
                        className="px-10 py-5 bg-white text-pink-600 font-bold rounded-full shadow-lg hover:bg-gray-100 transition-colors text-lg"
                    >
                        Get Free Quote
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;
