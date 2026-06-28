// src/components/Sauces.jsx
import { useSelector } from 'react-redux';

export default function Sauces() {
  const products = useSelector(state => state.products.products);
  // ✅ ЗАЩИТА
  const productsArray = Array.isArray(products) ? products : [];
  
  const sauces = productsArray.filter(p => p.category === 'sauces');
  const drinks = productsArray.filter(p => p.category === 'drinks');

  return (
    <div className="sauces-section">
      {/* Соусы */}
      <div className="sauces-block">
        <h3>🥣 Соусы</h3>
        <div className="sauces-grid">
          {sauces.length > 0 ? (
            sauces.map(sauce => (
              <div key={sauce.id} className="sauce-item">
                <span className="sauce-icon">{sauce.icon || '🧂'}</span>
                <span className="sauce-name">{sauce.name}</span>
                <span className="sauce-price">{sauce.price} сом</span>
              </div>
            ))
          ) : (
            <p style={{ color: 'var(--gray)', padding: '1rem' }}>
              Нет соусов. Добавьте их в админке!
            </p>
          )}
        </div>
      </div>

      {/* Напитки */}
      <div className="drinks-block">
        <h3>🥤 Напитки</h3>
        <div className="drinks-grid">
          {drinks.length > 0 ? (
            drinks.map(drink => (
              <div key={drink.id} className="drink-item">
                <span className="drink-icon">{drink.icon || '🧃'}</span>
                <span className="drink-name">{drink.name}</span>
                <span className="drink-price">{drink.price} сом</span>
              </div>
            ))
          ) : (
            <p style={{ color: 'var(--gray)', padding: '1rem' }}>
              Нет напитков. Добавьте их в админке!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}