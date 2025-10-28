import React from 'react';
import './BookItem.css';

const BookItem = ({ book, onEdit, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${book.title}"?`)) {
      onDelete(book._id);
    }
  };

  return (
    <div className="book-item">
      <div className="book-item-inner">
        <div className="book-header">
          <h3 className="book-title">{book.title}</h3>
          <span className={`stock-badge ${book.stock === 0 ? 'out-of-stock' : ''}`}>
            {book.stock === 0 ? 'Out of Stock' : `${book.stock} in stock`}
          </span>
        </div>
        
        <div className="book-details">
          <p className="author">
            <span className="label">Author:</span>
            <span className="value">{book.author}</span>
          </p>
          <p className="price">
            <span className="label">Price:</span>
            <span className="value">₹{parseFloat(book.price).toFixed(2)}</span>
          </p>
        </div>

        <div className="book-actions">
          <button onClick={() => onEdit(book)} className="btn-edit" title="Edit book">
            ✏️ Edit
          </button>
          <button onClick={handleDelete} className="btn-delete" title="Delete book">
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookItem;
