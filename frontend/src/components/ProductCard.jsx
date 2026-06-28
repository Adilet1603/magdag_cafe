

import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice';
import { useState } from 'react';
import { deleteProduct } from '../store/slices/productsSlice';

const badgeMap = {
  hit: { label: '🔥 Хит', className: 'badge-hit' },
  halal: { label: '✅ Халал', className: 'badge-halal' },
  new: { label: '🆕 Новинка', className: 'badge-new' },
};

const EMOJI_MAP = {
  pizza: '🍕',
  drinks: '🥤',
  sauces: '🥣',
  default: '🍕',
};

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const auth = useSelector(state => state.auth);
  const [isAdded, setIsAdded] = useState(false);
  const [selectedSize, setSelectedSize] = useState('25 см');
  const [isDeleting, setIsDeleting] = useState(false);

  // Проверка существования продукта
  if (!product || !product.id) {
    return null;
  }

  const parseSizes = (sizesStr) => {
    if (!sizesStr) return ['25 см'];
    const matches = sizesStr.match(/\d+\s*см/g);
    return matches || ['25 см'];
  };

  const sizes = parseSizes(product.sizes);
  const emoji = EMOJI_MAP[product.category] || EMOJI_MAP.default;

  // Проверка, является ли пользователь админом
  const isAdmin = auth.isAuthenticated && auth.user?.role === 'admin';

  const handleAddToCart = () => {
    const productWithSize = {
      ...product,
      selectedSize: selectedSize,
    };
    dispatch(addToCart(productWithSize));
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1000);
  };

  // const handleDelete = () => {
  //   if (window.confirm(`Удалить "${product.name}" из меню?`)) {
  //     dispatch(deleteProduct(product.id));
  //   }
  // };

   const handleDelete = () => {
    if (isDeleting) return;
    
    if (window.confirm(`🗑️ Удалить "${product.name}" из меню?`)) {
      setIsDeleting(true);
      
      // Удаляем через Redux
      dispatch(deleteProduct(product.id));
      
      // Небольшая задержка для анимации
      setTimeout(() => {
        setIsDeleting(false);
      }, 200);
    }
  };

  const hasImage = product.img && product.img.startsWith('data:image');

  return (
    <div className="product-card">
      {/* Изображение или эмодзи */}
      {hasImage ? (
        <img 
          src={product.img} 
          alt={product.name}
          style={{ 
            width: '100%', 
            height: '180px', 
            objectFit: 'cover',
            borderRadius: '12px',
          }}
        />
      ) : (
        <div style={{ 
          width: '100%', 
          height: '180px', 
          background: 'linear-gradient(135deg, #f8f4f0, #f0ebe5)',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          fontSize: '5rem',
          borderRadius: '12px',
          border: '2px dashed #ddd',
        }}>
          {emoji}
        </div>
      )}

      {/* Кнопка удаления - только для админа
      {isAdmin && (
        <button
          onClick={handleDelete}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'rgba(231, 76, 60, 0.9)',
            color: '#fff',
            border: 'none',
            padding: '0.3rem 0.7rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '0.8rem',
            fontWeight: 600,
            transition: '0.2s',
            zIndex: 10,
          }}
          onMouseEnter={(e) => e.target.style.background = '#c0392b'}
          onMouseLeave={(e) => e.target.style.background = 'rgba(231, 76, 60, 0.9)'}
        >
          🗑️ Удалить
        </button>
      )} */}

 {/* Кнопка удаления - только для админа */}
      {isAdmin && (
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: isDeleting ? '#999' : 'rgba(231, 76, 60, 0.9)',
            color: '#fff',
            border: 'none',
            padding: '0.3rem 0.7rem',
            borderRadius: '8px',
            cursor: isDeleting ? 'not-allowed' : 'pointer',
            fontSize: '0.8rem',
            fontWeight: 600,
            transition: '0.2s',
            zIndex: 10,
          }}
          onMouseEnter={(e) => {
            if (!isDeleting) {
              e.target.style.background = '#c0392b';
            }
          }}
          onMouseLeave={(e) => {
            if (!isDeleting) {
              e.target.style.background = 'rgba(231, 76, 60, 0.9)';
            }
          }}
        >
          {isDeleting ? '⏳' : '🗑️ Удалить'}
        </button>
      )}
      <div>
        {product.badge && (
          // <span className={`badge ${badgeMap[product.badge]?.className || ''}`}>
          //   {badgeMap[product.badge]?.label || product.badge}
          // </span>
             <span className={`badge badge-${product.badge}`}>
            {product.badge === 'hit' && '🔥 Хит продаж'}
            {product.badge === 'new' && '✨ Новинка'}
            {product.badge === 'halal' && '✅ Халал'}
          </span>
        )}
        <div className="card-title">{product.name}</div>
        <div className="card-desc">{product.desc}</div>
        
        {/* Выбор размера */}
        <div style={{ display: 'flex', gap: '0.5rem', margin: '0.5rem 0', flexWrap: 'wrap' }}>
          {sizes.map(size => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              style={{
                padding: '0.2rem 0.8rem',
                borderRadius: '20px',
                border: selectedSize === size ? '2px solid #E8511A' : '1px solid #ddd',
                background: selectedSize === size ? '#E8511A' : 'transparent',
                color: selectedSize === size ? '#fff' : '#333',
                cursor: 'pointer',
                fontSize: '0.75rem',
                fontWeight: 600,
                transition: '0.2s',
              }}
            >
              {size}
            </button>
          ))}
        </div>

        <div className="card-footer">
          <div>
            <div className="price">{product.price} сом</div>
            <div className="sizes">{product.sizes}</div>
          </div>
          <button 
            className="add-to-cart" 
            onClick={handleAddToCart}
            style={{
              background: isAdded ? '#27ae60' : '#2ECC40',
              transition: '0.2s',
            }}
          >
            {isAdded ? '✅ Добавлено!' : '➕ В корзину'}
          </button>
        </div>
      </div>
    </div>
  );
}