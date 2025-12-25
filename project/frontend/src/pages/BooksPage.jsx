import { useEffect, useState } from 'react';
import { booksAPI } from '../services/api.js';
import BookCard from '../components/BookCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import Loader from '../components/Loader.jsx';

const BooksPage = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async (query) => {
    setLoading(true);
    try {
      const response = await booksAPI.getAll();
      let fetchedBooks = response.data;

      if (query) {
        fetchedBooks = fetchedBooks.filter(book =>
          book.title.toLowerCase().includes(query.toLowerCase())
        );
      }

      setBooks(fetchedBooks);
    } catch (error) {
      console.error('Failed to load books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    loadBooks(query);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">All Books</h1>
          <p className="text-gray-600">Discover your next favorite book from our collection</p>
        </div>

        <div className="mb-8">
          <SearchBar onSearch={handleSearch} placeholder="Search by title, author, or category..." />
        </div>

        {loading ? (
          <Loader text="Loading books..." />
        ) : books.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600">No books found matching your search.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                loadBooks();
              }}
              className="mt-4 text-blue-600 hover:text-blue-700 font-semibold"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <>
            <div className="mb-4 text-gray-600">
              {searchQuery ? (
                <p>
                  Found {books.length} book{books.length !== 1 ? 's' : ''} matching "{searchQuery}"
                </p>
              ) : (
                <p>
                  Showing all {books.length} book{books.length !== 1 ? 's' : ''}
                </p>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {books.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default BooksPage;
