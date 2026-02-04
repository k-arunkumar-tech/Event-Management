import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from '../ui/ScrollToTop';
import SocialBar from '../ui/SocialBar';
import { useEffect } from 'react';

const MainLayout = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-white font-sans antialiased selection:bg-pink-500 selection:text-white">
      <Navbar />
      
      <main className="flex-grow">
        <Outlet />
      </main>

      <Footer />
      <ScrollToTop />
      <SocialBar />
    </div>
  );
};

export default MainLayout;
