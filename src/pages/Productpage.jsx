import { useDispatch, useSelector } from 'react-redux';
import Header from '../components/Header';
import ProcuctCard from '../components/ProductCard';
import { clearCart } from '../slices/cartSlice.js';
import { useEffect } from 'react';
import { fetchProducts } from '../slices/productSlice.js';

export default function ProductPage() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  const {
    items: products,
    status,
    error,
  } = useSelector((state) => state.product);
  
  return (
    <>
      <Header />
      <div className="body-container">
        <div className='buttons'>
          <button onClick={()=>dispatch(clearCart(0))}>clear</button>
        </div>
        <div className='products-container'>
          {
            products.length
            ? products.map((product) => (
                <ProcuctCard key={product.id} product={product} />
              ))
            : ''
          }
        </div>
        
      </div>
    </>
  );
}
