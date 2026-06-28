// import { useSelector, useDispatch } from 'react-redux';
// import { useState, useEffect } from 'react';
// import { removeFromCart, clearCart, syncCart } from '../store/slices/cartSlice';
// import { closeCart } from '../store/slices/uiSlice';
// import { sendWhatsAppOrder } from '../utils/whatsapp';

// export default function CartPopup() {
//   const cart = useSelector(state => state.cart);
//   const isOpen = useSelector(state => state.ui.cartOpen);
//   const dispatch = useDispatch();

//   const [address, setAddress] = useState('');
//   const [phone, setPhone] = useState('');

//   // Синхронизация при открытии корзины
//   useEffect(() => {
//     if (isOpen) {
//       dispatch(syncCart());
//     }
//   }, [isOpen, dispatch]);

//   const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

//   if (!isOpen) return null;

//   const handleOrder = () => {
//     if (!address.trim() || !phone.trim()) {
//       alert('Пожалуйста, заполните адрес и телефон!');
//       return;
//     }
//     sendWhatsAppOrder(cart, total, address, phone);
//   };

//   return (
//     <div className={`cart-popup ${isOpen ? 'active' : ''}`}>
//       <div className="cart-content">
//         <button className="close-cart" onClick={() => dispatch(closeCart())}>&times;</button>
//         <h3>Ваша корзина</h3>
        
//         {!cart.length ? (
//           <p>Корзина пуста</p>
//         ) : (
//           <>
//             {cart.map(item => (
//               <div className="cart-item" key={item.id + (item.selectedSize || '')}>
//                 <div>
//                   <div>{item.name}</div>
//                   <div style={{ fontSize: '0.8rem', color: '#888' }}>
//                     {item.selectedSize || '25 см'} x{item.qty}
//                   </div>
//                 </div>
//                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
//                   <span>{item.price * item.qty} сом</span>
//                   <button 
//                     onClick={() => dispatch(removeFromCart(item.id))} 
//                     style={{ color: '#E8511A', cursor: 'pointer', fontSize: '1.2rem' }}
//                   >
//                     ✕
//                   </button>
//                 </div>
//               </div>
//             ))}
            
//             <div className="cart-total">
//               <strong>Итого: {total} сом</strong>
//             </div>

//             <div style={{ margin: '1rem 0' }}>
//               <input
//                 type="text"
//                 placeholder="📍 Ваш адрес"
//                 value={address}
//                 onChange={(e) => setAddress(e.target.value)}
//                 style={{
//                   width: '100%',
//                   padding: '0.6rem',
//                   marginBottom: '0.5rem',
//                   border: '1px solid #ddd',
//                   borderRadius: '8px',
//                   fontSize: '1rem',
//                 }}
//               />
//               <input
//                 type="tel"
//                 placeholder="📞 Ваш телефон"
//                 value={phone}
//                 onChange={(e) => setPhone(e.target.value)}
//                 style={{
//                   width: '100%',
//                   padding: '0.6rem',
//                   border: '1px solid #ddd',
//                   borderRadius: '8px',
//                   fontSize: '1rem',
//                 }}
//               />
//             </div>

//             <button
//               onClick={handleOrder}
//               style={{
//                 background: '#2ECC40',
//                 color: '#fff',
//                 border: 'none',
//                 padding: '0.8rem 1.5rem',
//                 borderRadius: '50px',
//                 fontWeight: 600,
//                 width: '100%',
//                 fontSize: '1rem',
//                 cursor: 'pointer',
//               }}
//             >
//               📱 Заказать в WhatsApp
//             </button>
//             <button
//               onClick={() => {
//                 if (window.confirm('Очистить корзину?')) {
//                   dispatch(clearCart());
//                 }
//               }}
//               style={{
//                 marginTop: '0.5rem',
//                 background: 'transparent',
//                 border: '1px solid #ddd',
//                 padding: '0.5rem',
//                 borderRadius: '8px',
//                 width: '100%',
//                 cursor: 'pointer',
//               }}
//             >
//               Очистить корзину
//             </button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }