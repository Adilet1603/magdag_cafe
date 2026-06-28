// import { useSelector, useDispatch } from 'react-redux';
// import { Link } from 'react-router-dom';
// import { removeFromCart, clearCart, addToCart } from '../store/slices/cartSlice';
// import { useState } from 'react';
// import { sendWhatsAppOrder } from '../utils/whatsapp';

// export default function Cart() {
//   const cart = useSelector(state => state.cart);
//   const dispatch = useDispatch();
//   const [address, setAddress] = useState('');
//   const [phone, setPhone] = useState('');
//   const [promoCode, setPromoCode] = useState('');
//   const [discount, setDiscount] = useState(0);

//   const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
//   const deliveryFee = subtotal >= 1000 ? 0 : 150;
//   const total = subtotal + deliveryFee - discount;

//   const handleQuantityChange = (item, delta) => {
//     if (delta > 0) {
//       dispatch(addToCart(item));
//     } else {
//       dispatch(removeFromCart(item.id));
//     }
//   };

//   const handlePromoCode = () => {
//     if (promoCode.toLowerCase() === 'magdag10') {
//       setDiscount(subtotal * 0.1);
//       alert('✅ Промокод применён! Скидка 10%');
//     } else {
//       alert('❌ Неверный промокод');
//     }
//   };

//   const handleOrder = () => {
//     if (!address.trim() || !phone.trim()) {
//       alert('Пожалуйста, заполните адрес и телефон!');
//       return;
//     }
//     sendWhatsAppOrder(cart, total, address, phone);
//   };

//   // Пустая корзина
//   if (!cart.length) {
//     return (
//       <div className="cart-empty">
//         <div className="cart-empty-icon">🛒</div>
//         <h2>Корзина пуста</h2>
//         <p>Добавьте товары из меню</p>
//         <Link to="/" className="btn-primary">Вернуться в меню</Link>
//       </div>
//     );
//   }

//   return (
//     <div className="cart-page">
//       {/* Левая колонка — список товаров */}
//       <div className="cart-items-column">
//         <div className="cart-header">
//           <h2>🛒 Корзина</h2>
//           <span className="cart-count">
//             {cart.reduce((sum, i) => sum + i.qty, 0)} товар(а/ов) · {subtotal} сом
//           </span>
//         </div>

//         {cart.map(item => (
//           <div className="cart-item" key={item.id + (item.selectedSize || '')}>
//             <div className="cart-item-emoji">🍕</div>
//             <div className="cart-item-info">
//               <div className="cart-item-name">{item.name}</div>
//               <div className="cart-item-size">
//                 {item.selectedSize || '25 см'} · {item.price} сом/шт
//               </div>
//             </div>
//             <div className="cart-item-controls">
//               <button 
//                 className="qty-btn" 
//                 onClick={() => handleQuantityChange(item, -1)}
//               >
//                 −
//               </button>
//               <span className="qty-value">{item.qty}</span>
//               <button 
//                 className="qty-btn plus" 
//                 onClick={() => handleQuantityChange(item, 1)}
//               >
//                 +
//               </button>
//             </div>
//             <div className="cart-item-total">
//               {item.price * item.qty} сом
//             </div>
//           </div>
//         ))}

//         <div className="cart-actions">
//           <Link to="/" className="continue-shopping">← Продолжить покупки</Link>
//           <button 
//             className="clear-cart"
//             onClick={() => {
//               if (window.confirm('Очистить корзину?')) {
//                 dispatch(clearCart());
//               }
//             }}
//           >
//             Очистить корзину
//           </button>
//         </div>
//       </div>

//       {/* Правая колонка — итого */}
//       <div className="cart-summary">
//         <h3>Ваш заказ</h3>

//         <div className="summary-row">
//           <span>Товары ({cart.reduce((sum, i) => sum + i.qty, 0)} шт.)</span>
//           <span>{subtotal} сом</span>
//         </div>

//         <div className="summary-row">
//           <span>Доставка</span>
//           <span className={deliveryFee === 0 ? 'free-delivery' : ''}>
//             {deliveryFee === 0 ? 'Бесплатно' : deliveryFee + ' сом'}
//           </span>
//         </div>

//         {discount > 0 && (
//           <div className="summary-row discount">
//             <span>Скидка</span>
//             <span>-{discount} сом</span>
//           </div>
//         )}

//         <div className="summary-total">
//           <span>Итого к оплате:</span>
//           <span>{total} сом</span>
//         </div>

//         {/* Промокод */}
//         <div className="promo-section">
//           <input
//             type="text"
//             placeholder="Промокод"
//             value={promoCode}
//             onChange={(e) => setPromoCode(e.target.value)}
//           />
//           <button onClick={handlePromoCode}>Применить</button>
//         </div>

//         {/* Адрес и телефон */}
//         <div className="order-fields">
//           <input
//             type="text"
//             placeholder="📍 Адрес доставки"
//             value={address}
//             onChange={(e) => setAddress(e.target.value)}
//           />
//           <input
//             type="tel"
//             placeholder="📞 Телефон"
//             value={phone}
//             onChange={(e) => setPhone(e.target.value)}
//           />
//         </div>

//         {/* Кнопка заказа */}
//         <button className="order-btn" onClick={handleOrder}>
//           📱 Оформить заказ →
//         </button>

//         {/* Информация о доставке */}
//         <div className="delivery-info">
//           <span>⏳ Доставка: 30-60 минут</span>
//           <span>🔗 Бесплатно при заказе от 1000 сом</span>
//           <span>📋 Оплата картой или наличными</span>
//           <span className="min-order">Минимальная сумма заказа: 500 сом</span>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromCart, clearCart, addToCart } from '../store/slices/cartSlice';
import { useState } from 'react';
import { sendWhatsAppOrder } from '../utils/whatsapp';

export default function Cart() {
  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const deliveryFee = subtotal >= 1000 ? 0 : 150;
  const total = subtotal + deliveryFee - discount;

  const handleQuantityChange = (item, delta) => {
    if (delta > 0) {
      dispatch(addToCart(item));
    } else {
      dispatch(removeFromCart(item.id));
    }
  };

  const handlePromoCode = () => {
    if (promoCode.toLowerCase() === 'magdag10') {
      setDiscount(subtotal * 0.1);
      alert('✅ Промокод применён! Скидка 10%');
    } else {
      alert('❌ Неверный промокод');
    }
  };

  const handleOrder = () => {
    if (!address.trim() || !phone.trim()) {
      alert('Пожалуйста, заполните адрес и телефон!');
      return;
    }
    sendWhatsAppOrder(cart, total, address, phone);
  };

  // Пустая корзина
  if (!cart.length) {
    return (
      <div className="cart-empty">
        <div className="cart-empty-icon">🛒</div>
        <h2>Корзина пуста</h2>
        <p>Добавьте товары из меню</p>
        <Link to="/" className="btn-primary">Вернуться в меню</Link>
      </div>
    );
  }

  // Функция для проверки наличия изображения
  const hasImage = (item) => {
    return item.img && item.img.startsWith('data:image');
  };

  return (
    <div className="cart-page">
      {/* Левая колонка — список товаров */}
      <div className="cart-items-column">
        <div className="cart-header">
          <h2>🛒 Корзина</h2>
          <span className="cart-count">
            {cart.reduce((sum, i) => sum + i.qty, 0)} товар(а/ов) · {subtotal} сом
          </span>
        </div>

        {cart.map(item => (
          <div className="cart-item" key={item.id + (item.selectedSize || '')}>
            {/* Изображение или эмодзи */}
            {hasImage(item) ? (
              <img 
                src={item.img} 
                alt={item.name}
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '12px',
                  objectFit: 'cover',
                  border: '2px solid #f0ebe5'
                }}
              />
            ) : (
              <div className="cart-item-emoji">🍕</div>
            )}
            
            <div className="cart-item-info">
              <div className="cart-item-name">{item.name}</div>
              <div className="cart-item-size">
                {item.selectedSize || '25 см'} · {item.price} сом/шт
              </div>
            </div>
            <div className="cart-item-controls">
              <button 
                className="qty-btn" 
                onClick={() => handleQuantityChange(item, -1)}
              >
                −
              </button>
              <span className="qty-value">{item.qty}</span>
              <button 
                className="qty-btn plus" 
                onClick={() => handleQuantityChange(item, 1)}
              >
                +
              </button>
            </div>
            <div className="cart-item-total">
              {item.price * item.qty} сом
            </div>
          </div>
        ))}

        <div className="cart-actions">
          <Link to="/" className="continue-shopping">← Продолжить покупки</Link>
          <button 
            className="clear-cart"
            onClick={() => {
              if (window.confirm('Очистить корзину?')) {
                dispatch(clearCart());
              }
            }}
          >
            Очистить корзину
          </button>
        </div>
      </div>

      {/* Правая колонка — итого */}
      <div className="cart-summary">
        <h3>Ваш заказ</h3>

        <div className="summary-row">
          <span>Товары ({cart.reduce((sum, i) => sum + i.qty, 0)} шт.)</span>
          <span>{subtotal} сом</span>
        </div>

        <div className="summary-row">
          <span>Доставка</span>
          <span className={deliveryFee === 0 ? 'free-delivery' : ''}>
            {deliveryFee === 0 ? 'Бесплатно' : deliveryFee + ' сом'}
          </span>
        </div>

        {discount > 0 && (
          <div className="summary-row discount">
            <span>Скидка</span>
            <span>-{discount} сом</span>
          </div>
        )}

        <div className="summary-total">
          <span>Итого к оплате:</span>
          <span>{total} сом</span>
        </div>

        {/* Промокод */}
        <div className="promo-section">
          <input
            type="text"
            placeholder="Промокод"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
          />
          <button onClick={handlePromoCode}>Применить</button>
        </div>

        {/* Адрес и телефон */}
        <div className="order-fields">
          <input
            type="text"
            placeholder="📍 Адрес доставки"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          <input
            type="tel"
            placeholder="📞 Телефон"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        {/* Кнопка заказа */}
        <button className="order-btn" onClick={handleOrder}>
          📱 Оформить заказ →
        </button>

        {/* Информация о доставке */}
        <div className="delivery-info">
          <span>⏳ Доставка: 30-60 минут</span>
          <span>🔗 Бесплатно при заказе от 1000 сом</span>
          <span>📋 Оплата картой или наличными</span>
          <span className="min-order">Минимальная сумма заказа: 500 сом</span>
        </div>
      </div>
    </div>
  );
}