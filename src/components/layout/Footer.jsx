import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500">
              EventMaster
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Creating unforgettable memories with professional event planning services. We bring your vision to life.
            </p>
            <div className="flex space-x-4 pt-2">
              <SocialIcon icon={<FaFacebookF />} />
              <SocialIcon icon={<FaTwitter />} />
              <SocialIcon icon={<FaInstagram />} />
              <SocialIcon icon={<FaLinkedinIn />} />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <FooterLink to="/" text="Home" />
              <FooterLink to="/about" text="About Us" />
              <FooterLink to="/services" text="Services" />
              <FooterLink to="/events" text="Events" />
              <FooterLink to="/contact" text="Contact" />
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              <p className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">Wedding Planning</p>
              <p className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">Corporate Events</p>
              <p className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">Birthday Parties</p>
              <p className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">Product Launches</p>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start">
                <span className="mr-3 text-pink-500">📍</span>
                123 Event Street, Creative City, ST 10001
              </li>
              <li className="flex items-center">
                <span className="mr-3 text-pink-500">📞</span>
                +1 (555) 123-4567
              </li>
              <li className="flex items-center">
                <span className="mr-3 text-pink-500">✉️</span>
                hello@eventmaster.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} EventMaster. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ icon }) => (
  <a
    href="#"
    className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-gray-400 hover:bg-pink-500 hover:text-white transition-all duration-300"
  >
    {icon}
  </a>
);

const FooterLink = ({ to, text }) => (
  <li>
    <Link to={to} className="text-gray-400 text-sm hover:text-white transition-colors">
      {text}
    </Link>
  </li>
);

export default Footer;
