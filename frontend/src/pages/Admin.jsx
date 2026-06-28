
// import { useState, useRef } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { addProduct, editProduct, deleteProduct } from '../store/slices/productsSlice';

// export default function Admin() {
//   const products = useSelector(state => state.products);
//   const dispatch = useDispatch();
//   const fileInputRef = useRef(null);

//   const [form, setForm] = useState({
//     id: null,
//     name: '',
//     price: '',
//     desc: '',
//     sizes: '',
//     img: '',
//     badge: 'hit',
//   });

//   const [previewUrl, setPreviewUrl] = useState('');
//   const [loading, setLoading] = useState(false);

//   const triggerFileInput = () => {
//     fileInputRef.current.click();
//   };

//   const handleFileSelect = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     if (!file.type.startsWith('image/')) {
//       alert('Пожалуйста, выберите изображение');
//       return;
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       alert('Файл слишком большой. Максимум 5MB');
//       return;
//     }

//     const reader = new FileReader();
//     reader.onload = (e) => {
//       const base64Image = e.target.result;
//       setPreviewUrl(base64Image);
//       setForm(prev => ({ ...prev, img: base64Image }));
//     };
//     reader.readAsDataURL(file);
//   };

//   const removeImage = () => {
//     setPreviewUrl('');
//     setForm(prev => ({ ...prev, img: '' }));
//     if (fileInputRef.current) {
//       fileInputRef.current.value = '';
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setLoading(true);

//     if (!form.name.trim()) {
//       alert('Введите название товара');
//       setLoading(false);
//       return;
//     }

//     if (!form.price) {
//       alert('Введите цену товара');
//       setLoading(false);
//       return;
//     }

//     if (!form.img) {
//       alert('Пожалуйста, добавьте изображение товара!');
//       setLoading(false);
//       return;
//     }

//     const product = {
//       id: form.id || Date.now(),
//       name: form.name.trim(),
//       price: Number(form.price),
//       desc: form.desc.trim(),
//       sizes: form.sizes.trim(),
//       img: form.img,
//       badge: form.badge,
//     };

//     if (form.id) {
//       dispatch(editProduct(product));
//     } else {
//       dispatch(addProduct(product));
//     }

//     setForm({ id: null, name: '', price: '', desc: '', sizes: '', img: '', badge: 'hit' });
//     setPreviewUrl('');
//     if (fileInputRef.current) {
//       fileInputRef.current.value = '';
//     }
//     setLoading(false);
//     alert('✅ Товар успешно сохранен!');
//   };

//   const handleEdit = (product) => {
//     setForm({ ...product, id: product.id });
//     setPreviewUrl(product.img);
//   };

//   return (
//     <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 16px' }}>
//       <div style={{ 
//         background: '#FFFFFF', 
//         borderRadius: '16px', 
//         padding: '1.5rem',
//         boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
//       }}>
//         {/* Заголовок */}
//         <div style={{ 
//           display: 'flex', 
//           justifyContent: 'space-between', 
//           alignItems: 'center',
//           marginBottom: '1.5rem',
//           paddingBottom: '1rem',
//           borderBottom: '2px solid #f0ebe5',
//           flexWrap: 'wrap',
//           gap: '0.5rem'
//         }}>
//           <h2 style={{ 
//             fontFamily: "'Playfair Display', serif", 
//             fontSize: '1.5rem',
//             margin: 0
//           }}>
//             🛠️ Управление меню
//           </h2>
//           <span style={{ 
//             background: '#E8511A', 
//             color: '#fff', 
//             padding: '0.3rem 1rem', 
//             borderRadius: '50px', 
//             fontWeight: 600,
//             fontSize: '0.8rem'
//           }}>
//             {products.length} товаров
//           </span>
//         </div>

//         {/* Форма */}
//         <form onSubmit={handleSubmit}>
//           <h3 style={{ 
//             fontSize: '1.1rem', 
//             fontWeight: 700, 
//             marginBottom: '1rem',
//             color: '#1A1A1A'
//           }}>
//             {form.id ? '✏️ Редактировать' : '➕ Добавить'} товар
//           </h3>

//           {/* Поля в ряд */}
//           <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
//             <div>
//               <label style={{ 
//                 display: 'block', 
//                 fontWeight: 600, 
//                 marginBottom: '0.3rem',
//                 fontSize: '0.85rem'
//               }}>
//                 Название *
//               </label>
//               <input
//                 type="text"
//                 placeholder="Введите название"
//                 value={form.name}
//                 onChange={e => setForm({ ...form, name: e.target.value })}
//                 required
//                 style={{ 
//                   width: '100%', 
//                   padding: '0.7rem 1rem', 
//                   border: '2px solid #e0d8d0', 
//                   borderRadius: '10px',
//                   fontSize: '0.95rem',
//                   transition: '0.2s'
//                 }}
//                 onFocus={(e) => e.target.style.borderColor = '#E8511A'}
//                 onBlur={(e) => e.target.style.borderColor = '#e0d8d0'}
//               />
//             </div>

//             <div>
//               <label style={{ 
//                 display: 'block', 
//                 fontWeight: 600, 
//                 marginBottom: '0.3rem',
//                 fontSize: '0.85rem'
//               }}>
//                 Цена (сом) *
//               </label>
//               <input
//                 type="number"
//                 placeholder="Введите цену"
//                 value={form.price}
//                 onChange={e => setForm({ ...form, price: e.target.value })}
//                 required
//                 style={{ 
//                   width: '100%', 
//                   padding: '0.7rem 1rem', 
//                   border: '2px solid #e0d8d0', 
//                   borderRadius: '10px',
//                   fontSize: '0.95rem',
//                   transition: '0.2s'
//                 }}
//                 onFocus={(e) => e.target.style.borderColor = '#E8511A'}
//                 onBlur={(e) => e.target.style.borderColor = '#e0d8d0'}
//               />
//             </div>

//             <div>
//               <label style={{ 
//                 display: 'block', 
//                 fontWeight: 600, 
//                 marginBottom: '0.3rem',
//                 fontSize: '0.85rem'
//               }}>
//                 Описание
//               </label>
//               <textarea
//                 placeholder="Введите описание"
//                 value={form.desc}
//                 onChange={e => setForm({ ...form, desc: e.target.value })}
//                 rows="2"
//                 style={{ 
//                   width: '100%', 
//                   padding: '0.7rem 1rem', 
//                   border: '2px solid #e0d8d0', 
//                   borderRadius: '10px',
//                   fontSize: '0.95rem',
//                   resize: 'vertical',
//                   minHeight: '60px',
//                   transition: '0.2s'
//                 }}
//                 onFocus={(e) => e.target.style.borderColor = '#E8511A'}
//                 onBlur={(e) => e.target.style.borderColor = '#e0d8d0'}
//               />
//             </div>

//             <div>
//               <label style={{ 
//                 display: 'block', 
//                 fontWeight: 600, 
//                 marginBottom: '0.3rem',
//                 fontSize: '0.85rem'
//               }}>
//                 Размеры
//               </label>
//               <input
//                 type="text"
//                 placeholder="25·30·35"
//                 value={form.sizes}
//                 onChange={e => setForm({ ...form, sizes: e.target.value })}
//                 style={{ 
//                   width: '100%', 
//                   padding: '0.7rem 1rem', 
//                   border: '2px solid #e0d8d0', 
//                   borderRadius: '10px',
//                   fontSize: '0.95rem',
//                   transition: '0.2s'
//                 }}
//                 onFocus={(e) => e.target.style.borderColor = '#E8511A'}
//                 onBlur={(e) => e.target.style.borderColor = '#e0d8d0'}
//               />
//             </div>

//             <div>
//               <label style={{ 
//                 display: 'block', 
//                 fontWeight: 600, 
//                 marginBottom: '0.3rem',
//                 fontSize: '0.85rem'
//               }}>
//                 Бейдж
//               </label>
//               <select
//                 value={form.badge}
//                 onChange={e => setForm({ ...form, badge: e.target.value })}
//                 style={{ 
//                   width: '100%', 
//                   padding: '0.7rem 1rem', 
//                   border: '2px solid #e0d8d0', 
//                   borderRadius: '10px',
//                   fontSize: '0.95rem',
//                   background: '#fff'
//                 }}
//               >
//                 <option value="hit">🔥 Хит</option>
//                 <option value="halal">✅ Халал</option>
//                 <option value="new">🆕 Новинка</option>
//                 <option value="">Без бейджа</option>
//               </select>
//             </div>

//             {/* Изображение */}
//             <div>
//               <label style={{ 
//                 display: 'block', 
//                 fontWeight: 600, 
//                 marginBottom: '0.3rem',
//                 fontSize: '0.85rem'
//               }}>
//                 Изображение *
//               </label>
              
//               <input
//                 type="file"
//                 ref={fileInputRef}
//                 onChange={handleFileSelect}
//                 accept="image/*"
//                 style={{ display: 'none' }}
//               />

//               {previewUrl ? (
//                 <div style={{ 
//                   position: 'relative', 
//                   borderRadius: '10px', 
//                   overflow: 'hidden',
//                   border: '3px solid #2ECC40',
//                   maxWidth: '300px'
//                 }}>
//                   <img 
//                     src={previewUrl} 
//                     alt="Предпросмотр" 
//                     style={{ 
//                       width: '100%', 
//                       maxHeight: '200px', 
//                       objectFit: 'cover',
//                       display: 'block'
//                     }} 
//                   />
//                   <button
//                     type="button"
//                     onClick={removeImage}
//                     style={{
//                       position: 'absolute',
//                       top: '8px',
//                       right: '8px',
//                       background: 'rgba(231, 76, 60, 0.9)',
//                       color: '#fff',
//                       border: 'none',
//                       padding: '0.3rem 0.8rem',
//                       borderRadius: '50px',
//                       fontWeight: 600,
//                       cursor: 'pointer',
//                       fontSize: '0.8rem'
//                     }}
//                   >
//                     ✕ Удалить
//                   </button>
//                 </div>
//               ) : (
//                 <div 
//                   onClick={triggerFileInput}
//                   style={{
//                     border: '2px dashed #d0c8c0',
//                     borderRadius: '10px',
//                     padding: '1.5rem',
//                     textAlign: 'center',
//                     cursor: 'pointer',
//                     transition: '0.3s',
//                     background: '#FAFAFA'
//                   }}
//                   onMouseEnter={(e) => {
//                     e.currentTarget.style.borderColor = '#E8511A';
//                     e.currentTarget.style.background = '#FFF5ED';
//                   }}
//                   onMouseLeave={(e) => {
//                     e.currentTarget.style.borderColor = '#d0c8c0';
//                     e.currentTarget.style.background = '#FAFAFA';
//                   }}
//                 >
//                   <div style={{ fontSize: '2.5rem' }}>🖼️</div>
//                   <p style={{ fontWeight: 600, margin: '0.3rem 0', color: '#1A1A1A', fontSize: '0.9rem' }}>Нажмите для загрузки</p>
//                   <span style={{ color: '#6B6B6B', fontSize: '0.75rem' }}>JPG, PNG • макс. 5MB</span>
//                 </div>
//               )}
//             </div>

//             {/* Кнопки */}
//             <div style={{ 
//               display: 'flex', 
//               gap: '0.5rem', 
//               marginTop: '0.5rem',
//               flexWrap: 'wrap'
//             }}>
//               <button 
//                 type="submit" 
//                 disabled={loading}
//                 style={{
//                   background: 'linear-gradient(135deg, #2ECC40, #27ae60)',
//                   color: '#fff',
//                   border: 'none',
//                   padding: '0.7rem 1.5rem',
//                   borderRadius: '50px',
//                   fontWeight: 700,
//                   fontSize: '0.95rem',
//                   cursor: 'pointer',
//                   transition: '0.3s',
//                   flex: 1,
//                   minWidth: '120px'
//                 }}
//                 onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
//                 onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
//               >
//                 {loading ? '⏳ Сохранение...' : `💾 ${form.id ? 'Сохранить' : 'Добавить'}`}
//               </button>
//               {form.id && (
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setForm({ id: null, name: '', price: '', desc: '', sizes: '', img: '', badge: 'hit' });
//                     setPreviewUrl('');
//                     if (fileInputRef.current) {
//                       fileInputRef.current.value = '';
//                     }
//                   }}
//                   style={{
//                     background: '#E8511A',
//                     color: '#fff',
//                     border: 'none',
//                     padding: '0.7rem 1.5rem',
//                     borderRadius: '50px',
//                     fontWeight: 700,
//                     fontSize: '0.95rem',
//                     cursor: 'pointer',
//                     transition: '0.3s'
//                   }}
//                   onMouseEnter={(e) => e.target.style.background = '#c73e12'}
//                   onMouseLeave={(e) => e.target.style.background = '#E8511A'}
//                 >
//                   ✕ Отмена
//                 </button>
//               )}
//             </div>
//           </div>
//         </form>

//         {/* Список товаров */}
//         <div style={{ marginTop: '2rem' }}>
//           <h3 style={{ 
//             fontSize: '1.1rem', 
//             fontWeight: 700, 
//             marginBottom: '1rem',
//             color: '#1A1A1A'
//           }}>
//             📋 Список товаров
//           </h3>
          
//           {products.length === 0 ? (
//             <div style={{ 
//               textAlign: 'center', 
//               padding: '2rem', 
//               background: '#FDF6EC', 
//               borderRadius: '10px'
//             }}>
//               <p style={{ color: '#6B6B6B' }}>Нет добавленных товаров</p>
//             </div>
//           ) : (
//             products.map(p => (
//               <div 
//                 key={p.id} 
//                 style={{
//                   display: 'flex',
//                   justifyContent: 'space-between',
//                   alignItems: 'center',
//                   padding: '0.8rem',
//                   background: '#FFFFFF',
//                   borderRadius: '10px',
//                   marginBottom: '0.5rem',
//                   boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
//                   borderLeft: '3px solid transparent',
//                   transition: 'all 0.2s',
//                   flexWrap: 'wrap',
//                   gap: '0.5rem'
//                 }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.borderLeftColor = '#E8511A';
//                   e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.borderLeftColor = 'transparent';
//                   e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.06)';
//                 }}
//               >
//                 <div style={{ 
//                   display: 'flex', 
//                   alignItems: 'center', 
//                   gap: '0.8rem',
//                   flex: 1,
//                   minWidth: '150px'
//                 }}>
//                   <img 
//                     src={p.img || 'https://via.placeholder.com/40x40?text=🍕'} 
//                     alt={p.name}
//                     style={{ 
//                       width: '40px', 
//                       height: '40px', 
//                       borderRadius: '8px', 
//                       objectFit: 'cover', 
//                       border: '1px solid #f0ebe5'
//                     }}
//                   />
//                   <div>
//                     <div style={{ 
//                       fontWeight: 600, 
//                       color: '#1A1A1A', 
//                       fontSize: '0.9rem'
//                     }}>
//                       {p.name}
//                     </div>
//                     <div style={{ 
//                       display: 'flex', 
//                       alignItems: 'center', 
//                       gap: '0.5rem', 
//                       flexWrap: 'wrap'
//                     }}>
//                       <span style={{ fontWeight: 600, color: '#E8511A', fontSize: '0.85rem' }}>
//                         {p.price} сом
//                       </span>
//                       {p.badge && (
//                         <span style={{
//                           fontSize: '0.6rem',
//                           fontWeight: 600,
//                           padding: '0.1rem 0.5rem',
//                           borderRadius: '50px',
//                           background: p.badge === 'hit' ? '#fff3e0' : p.badge === 'halal' ? '#e8f5e9' : '#e3f2fd',
//                           color: p.badge === 'hit' ? '#e65100' : p.badge === 'halal' ? '#2e7d32' : '#1565c0'
//                         }}>
//                           {p.badge === 'hit' && '🔥 Хит'}
//                           {p.badge === 'halal' && '✅ Халал'}
//                           {p.badge === 'new' && '🆕 Новинка'}
//                         </span>
//                       )}
//                     </div>
//                   </div>
//                 </div>
                
//                 <div style={{ 
//                   display: 'flex', 
//                   gap: '0.3rem', 
//                   alignItems: 'center'
//                 }}>
//                   <button 
//                     onClick={() => handleEdit(p)} 
//                     style={{
//                       background: '#E8511A',
//                       color: '#fff',
//                       border: 'none',
//                       padding: '0.3rem 0.7rem',
//                       borderRadius: '6px',
//                       cursor: 'pointer',
//                       transition: '0.2s',
//                       fontSize: '0.8rem'
//                     }}
//                   >
//                     ✏️
//                   </button>
//                   <button 
//                     onClick={() => {
//                       if (window.confirm(`Удалить "${p.name}"?`)) {
//                         dispatch(deleteProduct(p.id));
//                       }
//                     }} 
//                     style={{
//                       background: '#e74c3c',
//                       color: '#fff',
//                       border: 'none',
//                       padding: '0.3rem 0.7rem',
//                       borderRadius: '6px',
//                       cursor: 'pointer',
//                       transition: '0.2s',
//                       fontSize: '0.8rem'
//                     }}
//                   >
//                     🗑️
//                   </button>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// src/pages/Admin.jsx
import { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addProduct, editProduct, deleteProduct } from '../store/slices/productsSlice';

export default function Admin() {
 const products = useSelector(state => state.products.products); // ✅ ПРАВИЛЬНО!
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  // ✅ ЗАЩИТА: проверяем, что products — это массив
  const productsArray = Array.isArray(products) ? products : [];

  const [form, setForm] = useState({
    id: null,
    name: '',
    price: '',
    desc: '',
    sizes: '',
    img: '',
    badge: 'hit',
    category: 'pizza',
  });

  const [previewUrl, setPreviewUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Пожалуйста, выберите изображение');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Файл слишком большой. Максимум 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const base64Image = e.target.result;
      setPreviewUrl(base64Image);
      setForm(prev => ({ ...prev, img: base64Image }));
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setPreviewUrl('');
    setForm(prev => ({ ...prev, img: '' }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const resetForm = () => {
    setForm({
      id: null,
      name: '',
      price: '',
      desc: '',
      sizes: '',
      img: '',
      badge: 'hit',
      category: 'pizza',
    });
    setPreviewUrl('');
    setIsEditing(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    if (!form.name.trim()) {
      alert('Введите название товара');
      setLoading(false);
      return;
    }

    if (!form.price) {
      alert('Введите цену товара');
      setLoading(false);
      return;
    }

    if (!form.img) {
      alert('Пожалуйста, добавьте изображение товара!');
      setLoading(false);
      return;
    }

    const product = {
      id: form.id || Date.now(),
      name: form.name.trim(),
      price: Number(form.price),
      desc: form.desc.trim(),
      sizes: form.sizes.trim(),
      img: form.img,
      badge: form.badge,
      category: form.category || 'pizza',
    };

    if (form.id) {
      dispatch(editProduct({ id: form.id, updatedProduct: product }));
    } else {
      dispatch(addProduct(product));
    }

    resetForm();
    setLoading(false);
    alert('✅ Товар успешно сохранен!');
  };

  const handleEdit = (product) => {
    setForm({
      id: product.id,
      name: product.name || '',
      price: product.price || '',
      desc: product.desc || '',
      sizes: product.sizes || '',
      img: product.img || '',
      badge: product.badge || 'hit',
      category: product.category || 'pizza',
    });
    setPreviewUrl(product.img || '');
    setIsEditing(true);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 16px' }}>
      <div style={{ 
        background: '#FFFFFF', 
        borderRadius: '16px', 
        padding: '1.5rem',
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        marginBottom: '2rem'
      }}>
        {/* Заголовок */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '1.5rem',
          paddingBottom: '1rem',
          borderBottom: '2px solid #f0ebe5',
          flexWrap: 'wrap',
          gap: '0.5rem'
        }}>
          <h2 style={{ 
            fontFamily: "'Playfair Display', serif", 
            fontSize: '1.5rem',
            margin: 0
          }}>
            🛠️ Управление меню
          </h2>
          <span style={{ 
            background: '#E8511A', 
            color: '#fff', 
            padding: '0.3rem 1rem', 
            borderRadius: '50px', 
            fontWeight: 600,
            fontSize: '0.8rem'
          }}>
            {productsArray.length} товаров
          </span>
        </div>

        {/* Форма */}
        <form onSubmit={handleSubmit}>
          <h3 style={{ 
            fontSize: '1.1rem', 
            fontWeight: 700, 
            marginBottom: '1rem',
            color: '#1A1A1A'
          }}>
            {isEditing ? '✏️ Редактировать' : '➕ Добавить'} товар
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div>
              <label style={{ 
                display: 'block', 
                fontWeight: 600, 
                marginBottom: '0.3rem',
                fontSize: '0.85rem'
              }}>
                Название *
              </label>
              <input
                type="text"
                placeholder="Введите название"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                required
                style={{ 
                  width: '100%', 
                  padding: '0.7rem 1rem', 
                  border: '2px solid #e0d8d0', 
                  borderRadius: '10px',
                  fontSize: '0.95rem',
                  transition: '0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#E8511A'}
                onBlur={(e) => e.target.style.borderColor = '#e0d8d0'}
              />
            </div>

            <div>
              <label style={{ 
                display: 'block', 
                fontWeight: 600, 
                marginBottom: '0.3rem',
                fontSize: '0.85rem'
              }}>
                Цена (сом) *
              </label>
              <input
                type="number"
                placeholder="Введите цену"
                value={form.price}
                onChange={e => setForm({ ...form, price: e.target.value })}
                required
                style={{ 
                  width: '100%', 
                  padding: '0.7rem 1rem', 
                  border: '2px solid #e0d8d0', 
                  borderRadius: '10px',
                  fontSize: '0.95rem',
                  transition: '0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#E8511A'}
                onBlur={(e) => e.target.style.borderColor = '#e0d8d0'}
              />
            </div>

            <div>
              <label style={{ 
                display: 'block', 
                fontWeight: 600, 
                marginBottom: '0.3rem',
                fontSize: '0.85rem'
              }}>
                Описание
              </label>
              <textarea
                placeholder="Введите описание"
                value={form.desc}
                onChange={e => setForm({ ...form, desc: e.target.value })}
                rows="2"
                style={{ 
                  width: '100%', 
                  padding: '0.7rem 1rem', 
                  border: '2px solid #e0d8d0', 
                  borderRadius: '10px',
                  fontSize: '0.95rem',
                  resize: 'vertical',
                  minHeight: '60px',
                  transition: '0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#E8511A'}
                onBlur={(e) => e.target.style.borderColor = '#e0d8d0'}
              />
            </div>

            <div>
              <label style={{ 
                display: 'block', 
                fontWeight: 600, 
                marginBottom: '0.3rem',
                fontSize: '0.85rem'
              }}>
                Размеры
              </label>
              <input
                type="text"
                placeholder="25 см · 30 см — 320 сом · 35 см — 420 сом"
                value={form.sizes}
                onChange={e => setForm({ ...form, sizes: e.target.value })}
                style={{ 
                  width: '100%', 
                  padding: '0.7rem 1rem', 
                  border: '2px solid #e0d8d0', 
                  borderRadius: '10px',
                  fontSize: '0.95rem',
                  transition: '0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#E8511A'}
                onBlur={(e) => e.target.style.borderColor = '#e0d8d0'}
              />
            </div>

            <div>
              <label style={{ 
                display: 'block', 
                fontWeight: 600, 
                marginBottom: '0.3rem',
                fontSize: '0.85rem'
              }}>
                Категория
              </label>
              <select
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}
                style={{ 
                  width: '100%', 
                  padding: '0.7rem 1rem', 
                  border: '2px solid #e0d8d0', 
                  borderRadius: '10px',
                  fontSize: '0.95rem',
                  background: '#fff'
                }}
              >
                <option value="pizza">🍕 Пиццы</option>
                <option value="snacks">🍟 Закуски</option>
                <option value="drinks">🥤 Напитки</option>
                <option value="sauces">🥣 Соусы</option>
              </select>
            </div>

            <div>
              <label style={{ 
                display: 'block', 
                fontWeight: 600, 
                marginBottom: '0.3rem',
                fontSize: '0.85rem'
              }}>
                Бейдж
              </label>
              <select
                value={form.badge}
                onChange={e => setForm({ ...form, badge: e.target.value })}
                style={{ 
                  width: '100%', 
                  padding: '0.7rem 1rem', 
                  border: '2px solid #e0d8d0', 
                  borderRadius: '10px',
                  fontSize: '0.95rem',
                  background: '#fff'
                }}
              >
                <option value="hit">🔥 Хит</option>
                <option value="halal">✅ Халал</option>
                <option value="new">🆕 Новинка</option>
                <option value="">Без бейджа</option>
              </select>
            </div>

            {/* Изображение */}
            <div>
              <label style={{ 
                display: 'block', 
                fontWeight: 600, 
                marginBottom: '0.3rem',
                fontSize: '0.85rem'
              }}>
                Изображение *
              </label>
              
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelect}
                accept="image/*"
                style={{ display: 'none' }}
              />

              {previewUrl ? (
                <div style={{ 
                  position: 'relative', 
                  borderRadius: '10px', 
                  overflow: 'hidden',
                  border: '3px solid #2ECC40',
                  maxWidth: '300px'
                }}>
                  <img 
                    src={previewUrl} 
                    alt="Предпросмотр" 
                    style={{ 
                      width: '100%', 
                      maxHeight: '200px', 
                      objectFit: 'cover',
                      display: 'block'
                    }} 
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      background: 'rgba(231, 76, 60, 0.9)',
                      color: '#fff',
                      border: 'none',
                      padding: '0.3rem 0.8rem',
                      borderRadius: '50px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontSize: '0.8rem'
                    }}
                  >
                    ✕ Удалить
                  </button>
                </div>
              ) : (
                <div 
                  onClick={triggerFileInput}
                  style={{
                    border: '2px dashed #d0c8c0',
                    borderRadius: '10px',
                    padding: '1.5rem',
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: '0.3s',
                    background: '#FAFAFA'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#E8511A';
                    e.currentTarget.style.background = '#FFF5ED';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#d0c8c0';
                    e.currentTarget.style.background = '#FAFAFA';
                  }}
                >
                  <div style={{ fontSize: '2.5rem' }}>🖼️</div>
                  <p style={{ fontWeight: 600, margin: '0.3rem 0', color: '#1A1A1A', fontSize: '0.9rem' }}>Нажмите для загрузки</p>
                  <span style={{ color: '#6B6B6B', fontSize: '0.75rem' }}>JPG, PNG • макс. 5MB</span>
                </div>
              )}
            </div>

            {/* Кнопки */}
            <div style={{ 
              display: 'flex', 
              gap: '0.5rem', 
              marginTop: '0.5rem',
              flexWrap: 'wrap'
            }}>
              <button 
                type="submit" 
                disabled={loading}
                style={{
                  background: 'linear-gradient(135deg, #2ECC40, #27ae60)',
                  color: '#fff',
                  border: 'none',
                  padding: '0.7rem 1.5rem',
                  borderRadius: '50px',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  transition: '0.3s',
                  flex: 1,
                  minWidth: '120px'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
              >
                {loading ? '⏳ Сохранение...' : `💾 ${isEditing ? 'Сохранить' : 'Добавить'}`}
              </button>
              {isEditing && (
                <button
                  type="button"
                  onClick={resetForm}
                  style={{
                    background: '#E8511A',
                    color: '#fff',
                    border: 'none',
                    padding: '0.7rem 1.5rem',
                    borderRadius: '50px',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    cursor: 'pointer',
                    transition: '0.3s'
                  }}
                  onMouseEnter={(e) => e.target.style.background = '#c73e12'}
                  onMouseLeave={(e) => e.target.style.background = '#E8511A'}
                >
                  ✕ Отмена
                </button>
              )}
            </div>
          </div>
        </form>
      </div>

      {/* Список товаров */}
      <div style={{ 
        background: '#FFFFFF', 
        borderRadius: '16px', 
        padding: '1.5rem',
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
      }}>
        <h3 style={{ 
          fontSize: '1.1rem', 
          fontWeight: 700, 
          marginBottom: '1rem',
          color: '#1A1A1A'
        }}>
          📋 Список товаров
        </h3>
        
        {productsArray.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '2rem', 
            background: '#FDF6EC', 
            borderRadius: '10px'
          }}>
            <p style={{ color: '#6B6B6B' }}>Нет добавленных товаров</p>
          </div>
        ) : (
          productsArray.map(p => (
            <div 
              key={p.id} 
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.8rem',
                background: '#FFFFFF',
                borderRadius: '10px',
                marginBottom: '0.5rem',
                boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                borderLeft: '3px solid transparent',
                transition: 'all 0.2s',
                flexWrap: 'wrap',
                gap: '0.5rem'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderLeftColor = '#E8511A';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderLeftColor = 'transparent';
                e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.06)';
              }}
            >
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.8rem',
                flex: 1,
                minWidth: '150px'
              }}>
                <img 
                  src={p.img || 'https://via.placeholder.com/40x40?text=🍕'} 
                  alt={p.name}
                  style={{ 
                    width: '40px', 
                    height: '40px', 
                    borderRadius: '8px', 
                    objectFit: 'cover', 
                    border: '1px solid #f0ebe5'
                  }}
                />
                <div>
                  <div style={{ 
                    fontWeight: 600, 
                    color: '#1A1A1A', 
                    fontSize: '0.9rem'
                  }}>
                    {p.name}
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.5rem', 
                    flexWrap: 'wrap'
                  }}>
                    <span style={{ fontWeight: 600, color: '#E8511A', fontSize: '0.85rem' }}>
                      {p.price} сом
                    </span>
                    {p.badge && (
                      <span style={{
                        fontSize: '0.6rem',
                        fontWeight: 600,
                        padding: '0.1rem 0.5rem',
                        borderRadius: '50px',
                        background: p.badge === 'hit' ? '#fff3e0' : p.badge === 'halal' ? '#e8f5e9' : '#e3f2fd',
                        color: p.badge === 'hit' ? '#e65100' : p.badge === 'halal' ? '#2e7d32' : '#1565c0'
                      }}>
                        {p.badge === 'hit' && '🔥 Хит'}
                        {p.badge === 'halal' && '✅ Халал'}
                        {p.badge === 'new' && '🆕 Новинка'}
                      </span>
                    )}
                    <span style={{
                      fontSize: '0.6rem',
                      fontWeight: 500,
                      padding: '0.1rem 0.5rem',
                      borderRadius: '50px',
                      background: '#f0ebe5',
                      color: '#6B6B6B'
                    }}>
                      {p.category === 'pizza' && '🍕'}
                      {p.category === 'snacks' && '🍟'}
                      {p.category === 'drinks' && '🥤'}
                      {p.category === 'sauces' && '🥣'}
                    </span>
                  </div>
                </div>
              </div>
              
              <div style={{ 
                display: 'flex', 
                gap: '0.3rem', 
                alignItems: 'center'
              }}>
                <button 
                  onClick={() => handleEdit(p)} 
                  style={{
                    background: '#E8511A',
                    color: '#fff',
                    border: 'none',
                    padding: '0.3rem 0.7rem',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    transition: '0.2s',
                    fontSize: '0.8rem'
                  }}
                  onMouseEnter={(e) => e.target.style.background = '#c73e12'}
                  onMouseLeave={(e) => e.target.style.background = '#E8511A'}
                >
                  ✏️
                </button>
                <button 
                  onClick={() => {
                    if (window.confirm(`Удалить "${p.name}"?`)) {
                      dispatch(deleteProduct(p.id));
                    }
                  }} 
                  style={{
                    background: '#e74c3c',
                    color: '#fff',
                    border: 'none',
                    padding: '0.3rem 0.7rem',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    transition: '0.2s',
                    fontSize: '0.8rem'
                  }}
                  onMouseEnter={(e) => e.target.style.background = '#c0392b'}
                  onMouseLeave={(e) => e.target.style.background = '#e74c3c'}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}