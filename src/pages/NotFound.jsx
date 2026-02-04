import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="pt-24 text-center min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-xl text-gray-400 mb-8">Page Not Found</p>
      <Link to="/" className="text-pink-500 hover:text-pink-400 underline">
        Go Back Home
      </Link>
    </div>
  );
};
export default NotFound;
