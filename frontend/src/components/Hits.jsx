// src/components/Hits.jsx
import { useSelector } from 'react-redux';
import ProductCard from './ProductCard';

export default function Hits() {
  const products = useSelector(state => state.products);
  
  // ✅ ЗАЩИТА: проверяем, что products — это массив
  const productsArray = Array.isArray(products) ? products : [];
  const hits = productsArray.filter(p => p.badge === 'hit');

  if (hits.length === 0) {
    return null;
  }

  return (
    <section className="hits-section" id="hits">
      <div className="section-head">
        <div className="section-eyebrow">🔥 Популярное</div>
        <h2>Хит <span className="highlight">продаж</span></h2>
      </div>
      <div className="menu-grid">
        {hits.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}