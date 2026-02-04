import { motion } from 'framer-motion';
import PageHeader from '../components/ui/PageHeader';

const galleryImages = [
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&w=800&q=80",
  "https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&w=800&q=80",
  "https://images.unsplash.com/photo-1544155843-580461ae0f49?ixlib=rb-4.0.3&w=800&q=80",
  "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.0.3&w=800&q=80",
  "https://images.unsplash.com/photo-1511285560982-1351cdeb9821?ixlib=rb-4.0.3&w=800&q=80",
  "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&w=800&q=80",
  "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-4.0.3&w=800&q=80",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&w=800&q=80",
  "https://images.unsplash.com/photo-1514525253440-b393452e3383?ixlib=rb-4.0.3&w=800&q=80"
];

const Gallery = () => {
    return (
        <div>
            <PageHeader 
                title="Visual Gallery" 
                subtitle="Captured moments from our spectacular events."
                bgImage="https://images.unsplash.com/photo-1459749411177-2298645795c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            />

            <section className="py-20 bg-slate-950">
                <div className="container mx-auto px-6">
                    <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                        {galleryImages.map((src, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="break-inside-avoid rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300"
                            >
                                <img 
                                    src={src} 
                                    alt={`Gallery Image ${index + 1}`} 
                                    className="w-full h-auto hover:scale-105 transition-transform duration-500 cursor-pointer"
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Gallery;
