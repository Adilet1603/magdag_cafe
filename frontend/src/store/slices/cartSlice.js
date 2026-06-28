import { createSlice } from '@reduxjs/toolkit';

// Загрузка корзины из localStorage
const loadCart = () => {
  try {
    const saved = localStorage.getItem('cart');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (error) {
    console.error('Error loading cart:', error);
  }
  return [];
};

// Сохранение корзины в localStorage
const saveCart = (state) => {
  try {
    localStorage.setItem('cart', JSON.stringify(state));
  } catch (error) {
    console.error('Error saving cart:', error);
  }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: loadCart(),
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = state.find(
        item => item.id === product.id && item.selectedSize === product.selectedSize
      );
      
      if (existing) {
        existing.qty += 1;
      } else {
        state.push({ ...product, qty: 1 });
      }
      
      saveCart(state);
    },
    
    removeFromCart: (state, action) => {
      const id = action.payload;
      const index = state.findIndex(item => item.id === id);
      
      if (index !== -1) {
        if (state[index].qty > 1) {
          state[index].qty -= 1;
        } else {
          state.splice(index, 1);
        }
        saveCart(state);
      }
    },
    
    clearCart: (state) => {
      state.length = 0;
      saveCart(state);
    },
    
    // Синхронизация корзины (для восстановления после перезагрузки)
    syncCart: (state) => {
      const saved = loadCart();
      state.length = 0;
      saved.forEach(item => state.push(item));
    },
  },
});

export const { addToCart, removeFromCart, clearCart, syncCart } = cartSlice.actions;
export default cartSlice.reducer;