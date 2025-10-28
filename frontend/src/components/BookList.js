import React from 'react';
import BookItem from './BookItem';
import './BookList.css';

const BookList = ({ books, onEdit, onDelete }) => {
  if (books.length === 0) {
    return (
      <div className="book-list-empty">
        <div className="empty-icon">📚</div>
        <h3>No Books Available</h3>
        <p>Add your first book using the form above!</p>
      </div>
    );
  }

  return (
    <div className="book-list">
      <div className="book-list-header">
        <h2>Book Inventory</h2>
        <span className="book-count">{books.length} {books.length === 1 ? 'Book' : 'Books'}</span>
      </div>
      <div className="book-grid">
        {books.map((book) => (
          <BookItem
            key={book._id}
            book={book}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default BookList;
