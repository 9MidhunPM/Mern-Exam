import { bookAPI } from '../services';

export const fetchAllBooksExample = async () => {
  try {
    const response = await bookAPI.getAllBooks();
    console.log('Books fetched:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching books:', error.message);
    throw error;
  }
};

export const createBookExample = async () => {
  const newBook = {
    title: 'Sample Book',
    author: 'John Doe',
    price: 29.99,
    stock: 10
  };

  try {
    const response = await bookAPI.createBook(newBook);
    console.log('Book created:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error creating book:', error.message);
    throw error;
  }
};

export const updateBookExample = async (bookId) => {
  const updatedData = {
    title: 'Updated Book Title',
    author: 'Jane Smith',
    price: 34.99,
    stock: 15
  };

  try {
    const response = await bookAPI.updateBook(bookId, updatedData);
    console.log('Book updated:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error updating book:', error.message);
    throw error;
  }
};

export const deleteBookExample = async (bookId) => {
  try {
    const response = await bookAPI.deleteBook(bookId);
    console.log('Book deleted:', response.message);
    return response;
  } catch (error) {
    console.error('Error deleting book:', error.message);
    throw error;
  }
};

export const getBookByIdExample = async (bookId) => {
  try {
    const response = await bookAPI.getBookById(bookId);
    console.log('Book details:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching book:', error.message);
    throw error;
  }
};

export const errorHandlingExample = async () => {
  try {
    const response = await bookAPI.getAllBooks();
    return response.data;
  } catch (error) {
    if (error.message.includes('No response from server')) {
      console.error('Backend is not running!');
      alert('Please start the backend server');
    } else {
      console.error('API Error:', error.message);
    }
    throw error;
  }
};
