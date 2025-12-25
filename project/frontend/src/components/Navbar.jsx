import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, ShoppingCart, User, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useEffect, useState } from 'react';

const Navbar = () => {
  const { getItemCount } = useCart();
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const itemCount = getItemCount();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const user = localStorage.getItem('user');
    if (token && user) {
      setIsLoggedIn(true);
      try {
        const userData = JSON.parse(user);
        setUsername(userData.username);
      } catch (e) {
        console.error('Failed to parse user data');
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUsername('');
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors">
            <BookOpen size={32} />
            <span>BookStore</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Home
            </Link>
            <Link to="/books" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Books
            </Link>
            {isLoggedIn && (
              <Link to="/cart" className="relative text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center">
                <ShoppingCart size={20} className="mr-1" />
                Cart
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Link>
            )}
            {isLoggedIn ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">Welcome, {username}</span>
                <button
                  onClick={handleLogout}
                  className="text-gray-700 hover:text-red-600 font-medium transition-colors flex items-center"
                >
                  <LogOut size={20} className="mr-1" />
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center">
                <User size={20} className="mr-1" />
                Login
              </Link>
            )}
          </div>

          <div className="md:hidden flex items-center space-x-4">
            {isLoggedIn && (
              <Link to="/cart" className="relative text-gray-700">
                <ShoppingCart size={24} />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Link>
            )}
            {isLoggedIn ? (
              <button onClick={handleLogout} className="text-gray-700">
                <LogOut size={24} />
              </button>
            ) : (
              <Link to="/login" className="text-gray-700">
                <User size={24} />
              </Link>
            )}
          </div>
        </div>

        <div className="md:hidden pb-4">
          <div className="flex flex-col space-y-2">
            <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">
              Home
            </Link>
            <Link to="/books" className="text-gray-700 hover:text-blue-600 font-medium">
              Books
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
