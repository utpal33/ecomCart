import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import '../css/productCard.css';
import { addToCart, removeFromCart, decrementQuantity } from '../slices/cartSlice.js';

export default function ProcuctCard({ product }) {
  const dispatch = useDispatch();
  const [isExpanded, setIsExpanded] = useState(false);
  const isLong = product.description.length > 50;

  return (
    <div className="product-card">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="product-image"
      />

      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-desc">
          {!isExpanded ? (
            <>
              {isLong && product.description.slice(0, 50)}...
              <span
                style={{ cursor: 'pointer' }}
                onClick={() => setIsExpanded(!isExpanded)}
              >
                more
              </span>
            </>
          ) : (
            product.description
          )}
        </p>

        <div className="product-meta">
          <span className="price">₹2,499</span>
          <span className="rating">⭐ 4.5</span>
        </div>

        <div className="product-actions">
          <button
            className="btn decrement"
            onClick={() => dispatch(decrementQuantity(product))}
          >
            −
          </button>
          <button
            className="btn add"
            onClick={() => dispatch(addToCart(product))}
          >
            +
          </button>
          <button
            className="btn remove"
            onClick={() => dispatch(removeFromCart(product.id))}
          >
            del
          </button>
        </div>
      </div>
    </div>
  );
}
