import { FaWhatsapp, FaInstagram, FaFacebookF, FaYoutube } from 'react-icons/fa';

const SocialBar = () => {
  return (
    <div className="fixed left-0 top-1/2 transform -translate-y-1/2 z-40 hidden lg:flex flex-col space-y-2">
      <SocialLink
        href="#"
        icon={<FaWhatsapp size={20} />}
        color="bg-green-500"
        label="WhatsApp"
      />
      <SocialLink
        href="#"
        icon={<FaInstagram size={20} />}
        color="bg-pink-600"
        label="Instagram"
      />
      <SocialLink
        href="#"
        icon={<FaFacebookF size={20} />}
        color="bg-blue-600"
        label="Facebook"
      />
      <SocialLink
        href="#"
        icon={<FaYoutube size={20} />}
        color="bg-red-600"
        label="YouTube"
      />
    </div>
  );
};

const SocialLink = ({ href, icon, color, label }) => (
  <a
    href={href}
    className={`${color} text-white p-3 hover:pl-5 transition-all duration-300 w-12 hover:w-14 rounded-r-md flex items-center justify-center shadow-lg group`}
    aria-label={label}
  >
    <span className="group-hover:scale-110 transition-transform duration-200">
      {icon}
    </span>
  </a>
);

export default SocialBar;
