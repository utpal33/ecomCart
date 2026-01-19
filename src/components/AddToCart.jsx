import { useSelector } from 'react-redux';
import { cartItemCount } from '../slices/cartSlice';

export default function AddToCart() {
  const totalItems = useSelector(cartItemCount);
  console.log(
    'cartItems',
    useSelector((state) => state.cart.items)
  );
  return (
    <div className="cart">
      <span className="cart-icon">🛒</span>
      <span className="cart-count">{totalItems}</span>
    </div>
  );
}
