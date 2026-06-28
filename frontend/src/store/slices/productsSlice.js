
// import { createSlice } from '@reduxjs/toolkit';

// // Начальные товары
// const initialProducts = [
//   {
//     id: 1,
//     name: 'Маргарита',
//     price: 220,
//     desc: 'Томатный соус, моцарелла, свежий базилик',
//     sizes: '25·30·35',
//     img: 'https://via.placeholder.com/300x180?text=🍕',
//     badge: 'hit',
//     category: 'pizza'
//   },
//   {
//     id: 2,
//     name: 'Пепперони',
//     price: 270,
//     desc: 'Острая говяжья пепперони, томатный соус',
//     sizes: '25·30·35',
//     img: 'https://via.placeholder.com/300x180?text=🍕',
//     badge: 'halal',
//     category: 'pizza'
//   },
//   {
//     id: 3,
//     name: 'Мясная',
//     price: 290,
//     desc: 'Говядина халал, болгарский перец, лук, сыр',
//     sizes: '25·30·35',
//     img: 'https://via.placeholder.com/300x180?text=🍕',
//     badge: 'halal',
//     category: 'pizza'
//   },
//   {
//     id: 4,
//     name: '4 Сыра',
//     price: 280,
//     desc: 'Моцарелла, чеддер, пармезан, сливочный сыр',
//     sizes: '25·30·35',
//     img: 'https://via.placeholder.com/300x180?text=🍕',
//     badge: 'hit',
//     category: 'pizza'
//   }
// ];

// // Загрузка из localStorage
// const loadProducts = () => {
//   try {
//     const saved = localStorage.getItem('products');
//     if (saved) {
//       const parsed = JSON.parse(saved);
//       if (Array.isArray(parsed) && parsed.length > 0) {
//         return parsed;
//       }
//     }
//   } catch (error) {
//     console.error('Error loading products:', error);
//   }
//   return initialProducts;
// };

// // Сохранение в localStorage
// const saveProducts = (state) => {
//   try {
//     localStorage.setItem('products', JSON.stringify(state));
//   } catch (error) {
//     console.error('Error saving products:', error);
//   }
// };

// const productsSlice = createSlice({
//   name: 'products',
//   initialState: loadProducts(),
//   reducers: {
//     // ➕ Добавление товара
//     addProduct: (state, action) => {
//       const newProduct = {
//         ...action.payload,
//         id: Date.now()
//       };
//       state.push(newProduct);
//       saveProducts(state);
//       console.log('✅ Товар добавлен:', newProduct);
//     },
    
//     // ✏️ Редактирование товара
//     editProduct: (state, action) => {
//       const index = state.findIndex(p => p.id === action.payload.id);
//       if (index !== -1) {
//         state[index] = action.payload;
//         saveProducts(state);
//         console.log('✏️ Товар отредактирован:', action.payload);
//       } else {
//         console.warn('❌ Товар не найден для редактирования:', action.payload.id);
//       }
//     },
    
//     // 🗑️ УДАЛЕНИЕ товара (улучшенное)
//     deleteProduct: (state, action) => {
//       const id = action.payload;
//       console.log('🗑️ Попытка удалить товар с ID:', id);
      
//       // Находим индекс товара
//       const index = state.findIndex(p => p.id === id);
      
//       if (index !== -1) {
//         // Сохраняем имя товара для логирования
//         const productName = state[index].name;
        
//         // Удаляем товар из массива
//         state.splice(index, 1);
        
//         // Сохраняем в localStorage
//         saveProducts(state);
        
//         console.log(`✅ Товар "${productName}" (ID: ${id}) успешно удален`);
//         console.log(`📊 Осталось товаров: ${state.length}`);
        
//         return state;
//       } else {
//         console.warn(`❌ Товар с ID ${id} не найден для удаления`);
//         return state;
//       }
//     },
    
//     // 🗑️ Удаление нескольких товаров (опционально)
//     deleteMultipleProducts: (state, action) => {
//       const ids = action.payload;
//       console.log('🗑️ Удаление нескольких товаров:', ids);
      
//       const deletedCount = state.length;
//       state = state.filter(p => !ids.includes(p.id));
//       const remainingCount = state.length;
      
//       saveProducts(state);
//       console.log(`✅ Удалено ${deletedCount - remainingCount} товаров`);
      
//       return state;
//     },
    
//     // 🔄 Синхронизация с localStorage
//     syncProducts: (state) => {
//       const saved = loadProducts();
//       state.length = 0;
//       saved.forEach(item => state.push(item));
//       console.log('🔄 Товары синхронизированы с localStorage');
//     },
    
//     // 🗑️ Очистка всех товаров
//     clearProducts: (state) => {
//       state.length = 0;
//       saveProducts(state);
//       console.log('🗑️ Все товары удалены');
//     },
//   },
// });

// export const { 
//   addProduct, 
//   editProduct, 
//   deleteProduct, 
//   deleteMultipleProducts,
//   syncProducts,
//   clearProducts 
// } = productsSlice.actions;

// export default productsSlice.reducer;

/////////////


// import { createSlice } from '@reduxjs/toolkit';

// // Начальные товары
// const initialProducts = [
//   {
//     id: 1,
//     name: 'Маргарита',
//     price: 220,
//     desc: 'Томатный соус, моцарелла, свежий базилик',
//     sizes: '25·30·35',
//     img: 'https://via.placeholder.com/300x180?text=🍕',
//     badge: 'hit',
//     category: 'pizza'
//   },
//   {
//     id: 2,
//     name: 'Пепперони',
//     price: 270,
//     desc: 'Острая говяжья пепперони, томатный соус',
//     sizes: '25·30·35',
//     img: 'https://via.placeholder.com/300x180?text=🍕',
//     badge: 'halal',
//     category: 'pizza'
//   },
//   {
//     id: 3,
//     name: 'Мясная',
//     price: 290,
//     desc: 'Говядина халал, болгарский перец, лук, сыр',
//     sizes: '25·30·35',
//     img: 'https://via.placeholder.com/300x180?text=🍕',
//     badge: 'halal',
//     category: 'pizza'
//   },
//   {
//     id: 4,
//     name: '4 Сыра',
//     price: 280,
//     desc: 'Моцарелла, чеддер, пармезан, сливочный сыр',
//     sizes: '25·30·35',
//     img: 'https://via.placeholder.com/300x180?text=🍕',
//     badge: 'hit',
//     category: 'pizza'
//   }
// ];

// // Загрузка из localStorage
// const loadProducts = () => {
//   try {
//     const saved = localStorage.getItem('products');
//     if (saved) {
//       const parsed = JSON.parse(saved);
//       if (Array.isArray(parsed) && parsed.length > 0) {
//         return parsed;
//       }
//     }
//   } catch (error) {
//     console.error('Error loading products:', error);
//   }
//   return initialProducts;
// };

// // Сохранение в localStorage
// const saveProducts = (state) => {
//   try {
//     localStorage.setItem('products', JSON.stringify(state));
//   } catch (error) {
//     console.error('Error saving products:', error);
//   }
// };

// const productsSlice = createSlice({
//   name: 'products',
//   initialState: loadProducts(),
//   reducers: {
//     // ➕ Добавление товара
//     addProduct: (state, action) => {
//       const newProduct = {
//         ...action.payload,
//         id: Date.now()
//       };
//       state.push(newProduct);
//       saveProducts(state);
//       console.log('✅ Товар добавлен:', newProduct);
//     },
    
//     // ✏️ Редактирование товара
//     editProduct: (state, action) => {
//       const index = state.findIndex(p => p.id === action.payload.id);
//       if (index !== -1) {
//         state[index] = action.payload;
//         saveProducts(state);
//         console.log('✏️ Товар отредактирован:', action.payload);
//       } else {
//         console.warn('❌ Товар не найден для редактирования:', action.payload.id);
//       }
//     },
    
//     // 🗑️ УДАЛЕНИЕ товара (улучшенное)
//     deleteProduct: (state, action) => {
//       const id = action.payload;
//       console.log('🗑️ Попытка удалить товар с ID:', id);
      
//       // Находим индекс товара
//       const index = state.findIndex(p => p.id === id);
      
//       if (index !== -1) {
//         // Сохраняем имя товара для логирования
//         const productName = state[index].name;
        
//         // Удаляем товар из массива
//         state.splice(index, 1);
        
//         // Сохраняем в localStorage
//         saveProducts(state);
        
//         console.log(`✅ Товар "${productName}" (ID: ${id}) успешно удален`);
//         console.log(`📊 Осталось товаров: ${state.length}`);
        
//         return state;
//       } else {
//         console.warn(`❌ Товар с ID ${id} не найден для удаления`);
//         return state;
//       }
//     },
    
//     // 🗑️ Удаление нескольких товаров (опционально)
//     deleteMultipleProducts: (state, action) => {
//       const ids = action.payload;
//       console.log('🗑️ Удаление нескольких товаров:', ids);
      
//       const deletedCount = state.length;
//       state = state.filter(p => !ids.includes(p.id));
//       const remainingCount = state.length;
      
//       saveProducts(state);
//       console.log(`✅ Удалено ${deletedCount - remainingCount} товаров`);
      
//       return state;
//     },
    
//     // 🔄 Синхронизация с localStorage
//     syncProducts: (state) => {
//       const saved = loadProducts();
//       state.length = 0;
//       saved.forEach(item => state.push(item));
//       console.log('🔄 Товары синхронизированы с localStorage');
//     },
    
//     // 🗑️ Очистка всех товаров
//     clearProducts: (state) => {
//       state.length = 0;
//       saveProducts(state);
//       console.log('🗑️ Все товары удалены');
//     },
//   },
// });

// export const { 
//   addProduct, 
//   editProduct, 
//   deleteProduct, 
//   deleteMultipleProducts,
//   syncProducts,
//   clearProducts 
// } = productsSlice.actions;

// export default productsSlice.reducer;
// src/store/slices/productsSlice.js
import { createSlice } from '@reduxjs/toolkit';

// Начальные товары
const defaultProducts = [
  // ===== ПИЦЦЫ =====
  {
    id: 1,
    name: 'Маргарита',
    desc: 'Томатный соус, моцарелла, свежий базилик. Классика, которую любят все.',
    price: 220,
    sizes: '25 см · 30 см — 320 сом · 35 см — 420 сом',
    category: 'pizza',
    badge: 'hit',
    img: '/images/margarita.jpg',
  },
  {
    id: 2,
    name: 'Пепперони',
    desc: 'Острая говяжья пепперони, томатный соус, сыр моцарелла.',
    price: 270,
    sizes: '25 см · 30 см — 370 сом · 35 см — 470 сом',
    category: 'pizza',
    badge: 'halal',
    img: '/images/pepperoni.jpg',
  },
  {
    id: 3,
    name: 'Жульен',
    desc: 'Курица, грибы, сливочный соус, сыр. Вкус любимого жульена на пицце.',
    price: 280,
    sizes: '25 см · 30 см — 380 сом · 35 см — 480 сом',
    category: 'pizza',
    badge: 'new',
    img: '/images/julien.jpg',
  },
  {
    id: 4,
    name: 'Мясная',
    desc: 'Говядина халал, болгарский перец, лук, томатный соус, сыр.',
    price: 290,
    sizes: '25 см · 30 см — 390 сом · 35 см — 590 сом',
    category: 'pizza',
    badge: 'halal',
    img: '/images/meat.jpg',
  },
  {
    id: 5,
    name: '4 Сыра',
    desc: 'Моцарелла, чеддер, пармезан, сливочный сыр. Для настоящих любителей сыра.',
    price: 280,
    sizes: '25 см · 30 см — 380 сом · 35 см — 480 сом',
    category: 'pizza',
    badge: 'hit',
    img: '/images/4cheese.jpg',
  },
  {
    id: 6,
    name: 'Вегетарианская',
    desc: 'Томаты, перец, грибы, оливки, кукуруза, зелень. Свежо и сытно.',
    price: 240,
    sizes: '25 см · 30 см — 340 сом · 35 см — 440 сом',
    category: 'pizza',
    badge: 'new',
    img: '/images/vegan.jpg',
  },
  // ===== ЗАКУСКИ =====
  {
    id: 7,
    name: 'Картошка Фри',
    desc: 'Хрустящая золотистая картошка фри, приготовленная до идеальной корочки.',
    price: 120,
    sizes: 'Маленькая · Большая — 160 сом',
    category: 'snacks',
    badge: 'hit',
    img: '/images/fries.jpg',
    icon: '🍟',
  },
  {
    id: 8,
    name: 'Картошка по-деревенски',
    desc: 'Сочные дольки картофеля со специями, запечённые до румяной корочки.',
    price: 120,
    sizes: 'Маленькая · Большая — 160 сом',
    category: 'snacks',
    badge: 'new',
    img: '/images/rustic.jpg',
    icon: '🥔',
  },
  {
    id: 9,
    name: 'Крылышки',
    desc: 'Хрустящие куриные крылышки, обжаренные до золотистой корочки.',
    price: 250,
    sizes: '6 шт · 12 шт — 450 сом',
    category: 'snacks',
    badge: 'hit',
    img: '/images/wings.jpg',
    icon: '🍗',
  },
  // ===== СОУСЫ =====
  {
    id: 10,
    name: 'Сырный',
    desc: 'Нежный сливочный сырный соус',
    price: 40,
    category: 'sauces',
    icon: '🧀',
  },
  {
    id: 11,
    name: 'Чесночный',
    desc: 'Ароматный соус с чесноком и зеленью',
    price: 40,
    category: 'sauces',
    icon: '🧄',
  },
  {
    id: 12,
    name: 'Томатный',
    desc: 'Классический томатный соус с итальянскими травами',
    price: 40,
    category: 'sauces',
    icon: '🍅',
  },
  {
    id: 13,
    name: 'Остро-сладкий',
    desc: 'Пикантный соус с балансом остроты и сладости',
    price: 40,
    category: 'sauces',
    icon: '🌶️',
  },
  // ===== НАПИТКИ =====
  {
    id: 14,
    name: 'Компот',
    desc: 'Домашний компот из сухофруктов',
    price: 120,
    category: 'drinks',
    icon: '🏺',
  },
  {
    id: 15,
    name: 'Кола',
    desc: 'Классическая газировка',
    price: 120,
    category: 'drinks',
    icon: '🥤',
  },
  {
    id: 16,
    name: 'Фанта',
    desc: 'Апельсиновая газировка',
    price: 120,
    category: 'drinks',
    icon: '🍊',
  },
  {
    id: 17,
    name: 'Сок',
    desc: 'Натуральный фруктовый сок',
    price: 120,
    category: 'drinks',
    icon: '🧃',
  },
  {
    id: 18,
    name: 'Сок детский',
    desc: 'Маленький сок для малышей',
    price: 60,
    category: 'drinks',
    icon: '🧃',
  },
];

// Загружаем из localStorage или используем default
const loadProducts = () => {
  try {
    const stored = localStorage.getItem('magdag_products');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Failed to load products from localStorage', e);
  }
  return defaultProducts;
};

const initialState = {
  products: loadProducts(), // ✅ ВСЕГДА МАССИВ
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
      localStorage.setItem('magdag_products', JSON.stringify(state.products));
    },
    addProduct: (state, action) => {
      state.products.push(action.payload);
      localStorage.setItem('magdag_products', JSON.stringify(state.products));
    },
    editProduct: (state, action) => {
      const { id, updatedProduct } = action.payload;
      const index = state.products.findIndex(p => p.id === id);
      if (index !== -1) {
        state.products[index] = { ...state.products[index], ...updatedProduct };
        localStorage.setItem('magdag_products', JSON.stringify(state.products));
      }
    },
    deleteProduct: (state, action) => {
      state.products = state.products.filter(p => p.id !== action.payload);
      localStorage.setItem('magdag_products', JSON.stringify(state.products));
    },
  },
});

export const { setProducts, addProduct, editProduct, deleteProduct } = productsSlice.actions;
export default productsSlice.reducer;