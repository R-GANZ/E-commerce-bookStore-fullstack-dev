import { ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};

const truncateText = (text, limit) => {
  if (text.length > limit) {
    return text.substring(0, limit) + '...';
  }
  return text;
};

const BookCard = ({ book }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
      <Link to={`/books/${book.id}`} className="block">
        <div className="relative overflow-hidden h-64 bg-gray-200">
          <img
            src="https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=400"
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded-md text-sm font-semibold">
            ${book.price?.toFixed(2) || '0.00'}
          </div>
        </div>
      </Link>

      <div className="p-4">
        <Link to={`/books/${book.id}`}>
          <h3 className="text-lg font-bold text-gray-800 hover:text-blue-600 transition-colors">
            {truncateText(book.title, 40)}
          </h3>
        </Link>

        <div className="flex items-center mt-2">
          <div className="flex items-center">
            <Star size={16} className="text-yellow-400 fill-yellow-400" />
            <span className="ml-1 text-sm font-medium text-gray-700">4.5</span>
          </div>
          <span className="mx-2 text-gray-400">•</span>
          <span className="text-sm text-gray-600">{book.category?.name || 'Books'}</span>
        </div>

        <p className="text-sm text-gray-600 mt-2">
          Discover amazing books from your favorite authors
        </p>

        <button
          onClick={() => addToCart(book)}
          className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center justify-center transition-colors duration-200"
        >
          <ShoppingCart size={18} className="mr-2" />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default BookCard;
