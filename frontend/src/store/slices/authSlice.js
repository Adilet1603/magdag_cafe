import { createSlice } from '@reduxjs/toolkit';

// Загрузка состояния из localStorage
const loadAuth = () => {
  try {
    const saved = localStorage.getItem('auth');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error('Error loading auth:', error);
  }
  return { isAuthenticated: false, user: null };
};

// Сохранение состояния
const saveAuth = (state) => {
  try {
    localStorage.setItem('auth', JSON.stringify(state));
  } catch (error) {
    console.error('Error saving auth:', error);
  }
};

// Предустановленный админ (можно потом перенести в базу данных)
const ADMIN_CREDENTIALS = {
  email: 'admin@magdag.kg',
  password: 'admin123',
  name: 'Администратор',
  role: 'admin'
};

const authSlice = createSlice({
  name: 'auth',
  initialState: loadAuth(),
  reducers: {
    login: (state, action) => {
      const { email, password } = action.payload;
      
      // Проверка на админа
      if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
        state.isAuthenticated = true;
        state.user = {
          email: ADMIN_CREDENTIALS.email,
          name: ADMIN_CREDENTIALS.name,
          role: ADMIN_CREDENTIALS.role
        };
        saveAuth(state);
        return;
      }
      
      // Проверка на обычных пользователей (для регистрации)
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
        state.isAuthenticated = true;
        state.user = {
          email: user.email,
          name: user.name,
          role: 'user'
        };
        saveAuth(state);
      }
    },
    
    register: (state, action) => {
      const { name, email, password } = action.payload;
      
      // Сохраняем пользователя в localStorage
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      // Проверка на существующего пользователя
      if (users.find(u => u.email === email)) {
        throw new Error('Пользователь с таким email уже существует');
      }
      
      users.push({ name, email, password });
      localStorage.setItem('users', JSON.stringify(users));
      
      // Автоматический вход после регистрации
      state.isAuthenticated = true;
      state.user = { email, name, role: 'user' };
      saveAuth(state);
    },
    
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      saveAuth(state);
    },
    
    // Для проверки админа при входе на /admin
    checkAdmin: (state) => {
      if (state.user?.role === 'admin') {
        return true;
      }
      return false;
    }
  },
});

export const { login, register, logout, checkAdmin } = authSlice.actions;
export default authSlice.reducer;