// // src/components/Combo.jsx
// import { useDispatch } from 'react-redux';
// import { addToCart } from '../store/slices/cartSlice';

// export default function Combo() {
//   const dispatch = useDispatch();

//   const handleAddCombo = () => {
//     const comboItems = [
//       { id: 'combo-1', name: 'Маргарита 30 см', price: 999, qty: 1 },
//       { id: 'combo-2', name: 'Пепперони 30 см', price: 999, qty: 1 },
//       { id: 'combo-3', name: 'Аппетитная Курочка 30 см', price: 999, qty: 1 },
//     ];
//     comboItems.forEach(item => dispatch(addToCart(item)));
//   };

//   return (
//     <div className="combo-section">
//       <div className="combo-block">
//         <div className="combo-info">
//           <div className="combo-eyebrow">🔥 Специальное предложение</div>
//           <div className="combo-title">Комбо Мега</div>
//           <div className="combo-desc">3 пиццы 30 см: Маргарита + Пепперони + Аппетитная Курочка</div>
//           <div className="combo-save">Экономия более 200 сом!</div>
//         </div>
//         <div className="combo-price-block">
//           <div className="combo-price">999</div>
//           <div className="combo-price-label">сом</div>
//           <button onClick={handleAddCombo} className="combo-btn">Заказать</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// src/components/Combo.jsx
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice';

export default function Combo() {
  const dispatch = useDispatch();

  const handleAddCombo = () => {
    const comboItems = [
      { id: 'combo-1', name: 'Маргарита 30 см', price: 999, qty: 1 },
      { id: 'combo-2', name: 'Пепперони 30 см', price: 999, qty: 1 },
      { id: 'combo-3', name: 'Аппетитная Курочка 30 см', price: 999, qty: 1 },
    ];
    comboItems.forEach(item => dispatch(addToCart(item)));
  };

  return (
    <div className="combo-section">
      <div className="combo-block">
        <div className="combo-info">
          <div className="combo-eyebrow">🔥 Специальное предложение</div>
          <div className="combo-title">Комбо Мега</div>
          <div className="combo-desc">
            3 пиццы 30 см: Маргарита + Пепперони + Аппетитная Курочка
          </div>
          <div className="combo-save">Экономия более 200 сом!</div>
        </div>
        <div className="combo-price-block">
          <div className="combo-price">999</div>
          <div className="combo-price-label">сом</div>
          <button onClick={handleAddCombo} className="combo-btn">
            Заказать
          </button>
        </div>
      </div>
    </div>
  );
}