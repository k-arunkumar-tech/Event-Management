import { motion } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Bride",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    content: "EventMaster made our wedding absolutely magical! Every detail was perfect, and the team was so supportive throughout the process."
  },
  {
    name: "Michael Chen",
    role: "CEO, TechCorp",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    content: "The corporate retreat was a huge success. Professional, organized, and creative. Highly recommended for any business event."
  },
  {
    name: "Emily Davis",
    role: "Birthday Girl",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    content: "My 30th birthday party was the best night of my life thanks to EventMaster. The decor and entertainment were top-notch!"
  }
];

const TestimonialsPreview = () => {
  return (
    <section className="py-20 bg-slate-900 border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-pink-500 font-semibold tracking-wider text-sm">TESTIMONIALS</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-slate-950 p-8 rounded-2xl relative"
            >
              <FaQuoteLeft className="text-4xl text-slate-800 absolute top-6 right-6" />
              <div className="flex gap-1 text-yellow-500 mb-4">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
              <p className="text-gray-300 italic mb-6 leading-relaxed">"{testimonial.content}"</p>
              <div className="flex items-center">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full mr-4 border-2 border-pink-500"
                />
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-gray-500 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsPreview;
