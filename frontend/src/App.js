import React, { useState, useEffect } from 'react';
import './App.css';
import BookForm from './components/BookForm';
import BookList from './components/BookList';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { bookAPI } from './services';

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [editingBook, setEditingBook] = useState(null);

  useEffect(() => {
    fetchBooks();
  }, []);

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await bookAPI.getAllBooks();
      setBooks(response.data);
    } catch (err) {
      setError(err.message || 'Failed to fetch books. Make sure the backend is running.');
      console.error('Error fetching books:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async (bookData) => {
    try {
      setError(null);
      setSuccess(null);
      const response = await bookAPI.createBook(bookData);
      setSuccess(response.message || 'Book added successfully!');
      fetchBooks();
    } catch (err) {
      setError(err.message || 'Failed to add book. Please try again.');
      console.error('Error adding book:', err);
    }
  };

  const handleUpdateBook = async (bookData) => {
    try {
      setError(null);
      setSuccess(null);
      const response = await bookAPI.updateBook(editingBook._id, bookData);
      setSuccess(response.message || 'Book updated successfully!');
      setEditingBook(null);
      fetchBooks();
    } catch (err) {
      setError(err.message || 'Failed to update book. Please try again.');
      console.error('Error updating book:', err);
    }
  };

  const handleDeleteBook = async (id) => {
    try {
      setError(null);
      setSuccess(null);
      const response = await bookAPI.deleteBook(id);
      setSuccess(response.message || 'Book deleted successfully!');
      fetchBooks();
    } catch (err) {
      setError(err.message || 'Failed to delete book. Please try again.');
      console.error('Error deleting book:', err);
    }
  };

  const handleEditBook = (book) => {
    setEditingBook(book);
    setError(null);
    setSuccess(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingBook(null);
    setError(null);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>📚 Book Management System</h1>
        <p className="subtitle">Manage your book inventory with ease</p>
      </header>

      <main className="app-main">
        {error && (
          <ErrorMessage
            message={error}
            type="error"
            onClose={() => setError(null)}
          />
        )}

        {success && (
          <ErrorMessage
            message={success}
            type="success"
            onClose={() => setSuccess(null)}
          />
        )}

        <div className="main-container">
          <div className="form-section">
            <BookForm
              onSubmit={editingBook ? handleUpdateBook : handleAddBook}
              editingBook={editingBook}
              onCancel={handleCancelEdit}
            />
          </div>

          <div className="books-section">
            {loading ? (
              <LoadingSpinner message="Loading books..." />
            ) : (
              <BookList
                books={books}
                onEdit={handleEditBook}
                onDelete={handleDeleteBook}
              />
            )}
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>Built with React & Axios • Connected to Backend API</p>
      </footer>
    </div>
  );
}

export default App;
