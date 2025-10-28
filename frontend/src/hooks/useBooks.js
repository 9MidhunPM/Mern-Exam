import { useState, useEffect, useCallback } from 'react';
import { bookAPI } from '../services';

export const useBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchBooks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await bookAPI.getAllBooks();
      setBooks(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createBook = async (bookData) => {
    try {
      setError(null);
      await bookAPI.createBook(bookData);
      await fetchBooks();
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  const updateBook = async (id, bookData) => {
    try {
      setError(null);
      await bookAPI.updateBook(id, bookData);
      await fetchBooks();
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  const deleteBook = async (id) => {
    try {
      setError(null);
      await bookAPI.deleteBook(id);
      await fetchBooks();
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  return {
    books,
    loading,
    error,
    fetchBooks,
    createBook,
    updateBook,
    deleteBook,
  };
};
