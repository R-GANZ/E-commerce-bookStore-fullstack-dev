import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, ArrowLeft, BookOpen } from 'lucide-react';
import { booksAPI } from '../services/api.js';
import { useCart } from '../context/CartContext.jsx';
import Loader from '../components/Loader.jsx';

const BookDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBook = async () => {
      if (!id) return;

      setLoading(true);
      try {
        const response = await booksAPI.getById(id);
        setBook(response.data);
      } catch (error) {
        console.error('Failed to load book:', error);
      } finally {
        setLoading(false);
      }
    };

    loadBook();
  }, [id]);

  if (loading) {
    return <Loader text="Loading book details..." />;
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Book Not Found</h1>
          <p className="text-gray-600 mb-8">Sorry, we couldn't find the book you're looking for.</p>
          <button
            onClick={() => navigate('/books')}
            className="text-blue-600 hover:text-blue-700 font-semibold flex items-center justify-center mx-auto"
          >
            <ArrowLeft className="mr-2" size={20} />
            Back to Books
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/books')}
          className="mb-6 text-blue-600 hover:text-blue-700 font-semibold flex items-center"
        >
          <ArrowLeft className="mr-2" size={20} />
          Back to Books
        </button>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            <div className="flex justify-center">
              <img
                src="https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt={book.title}
                className="w-full max-w-md h-auto rounded-lg shadow-md"
              />
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full mb-4">
                  {book.category?.name || 'Books'}
                </span>
                <h1 className="text-4xl font-bold text-gray-800 mb-2">{book.title}</h1>

                <div className="flex items-center mb-6">
                  <div className="flex items-center mr-4">
                    <Star size={20} className="text-yellow-400 fill-yellow-400" />
                    <span className="ml-2 text-lg font-semibold text-gray-700">4.5</span>
                    <span className="ml-1 text-gray-500">/5</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">Description</h2>
                  <p className="text-gray-600 leading-relaxed">
                    This is an amazing book that will captivate your imagination and take you on an unforgettable journey.
                  </p>
                </div>
              </div>

              <div className="border-t pt-6">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl font-bold text-gray-800">${book.price?.toFixed(2) || '0.00'}</span>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => addToCart(book)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center transition-colors"
                  >
                    <ShoppingCart size={20} className="mr-2" />
                    Add to Cart
                  </button>
                  <button
                    onClick={() => navigate('/books')}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg flex items-center justify-center transition-colors"
                  >
                    <BookOpen size={20} className="mr-2" />
                    Browse More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailsPage;
