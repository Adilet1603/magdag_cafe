// src/components/Menu.jsx
import { useSelector } from 'react-redux';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';

export default function Menu() {
  const products = useSelector(state => state.products.products);
  const [category, setCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Все' },
    { id: 'pizza', label: '🍕 Пиццы' },
    { id: 'snacks', label: '🍟 Закуски' },
    { id: 'drinks', label: '🥤 Напитки' },
    { id: 'sauces', label: '🥣 Соусы' },
  ];

  // ✅ ЗАЩИТА
  const productsArray = Array.isArray(products) ? products : [];
  
  const filteredProducts = category === 'all' 
    ? productsArray 
    : productsArray.filter(p => p.category === category);

  return (
    <section className="menu-section" id="menu">
      <div className="section-head">
        <div className="section-eyebrow">Наше меню</div>
        <h2>Выберите свою пиццу</h2>
      </div>

      <div className="menu-tabs">
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`tab ${category === cat.id ? 'active' : ''}`}
            onClick={() => setCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p style={{ textAlign: 'center', color: '#888', padding: '2rem' }}>
          Нет товаров в этой категории
        </p>
      )}

      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <Link to="/cart" className="btn-primary">
          🛒 Перейти в корзину
        </Link>
      </div>
    </section>
  );
}