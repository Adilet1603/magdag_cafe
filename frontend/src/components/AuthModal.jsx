import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login, register } from '../store/slices/authSlice';
import { useNavigate } from 'react-router-dom';

export default function AuthModal({ isOpen, onClose }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!isLogin) {
      // Регистрация
      if (formData.password !== formData.confirmPassword) {
        setError('Пароли не совпадают');
        return;
      }
      
      if (formData.password.length < 6) {
        setError('Пароль должен быть не менее 6 символов');
        return;
      }

      try {
        dispatch(register({
          name: formData.name,
          email: formData.email,
          password: formData.password
        }));
        onClose();
        navigate('/');
      } catch (err) {
        setError(err.message);
      }
    } else {
      // Вход
      try {
        dispatch(login({
          email: formData.email,
          password: formData.password
        }));
        
        // Проверка, авторизован ли пользователь
        const auth = JSON.parse(localStorage.getItem('auth') || '{}');
        if (auth.isAuthenticated && auth.user?.role === 'admin') {
          onClose();
          navigate('/admin');
        } else if (auth.isAuthenticated) {
          onClose();
          navigate('/');
        } else {
          setError('Неверный email или пароль');
        }
      } catch (err) {
        setError('Ошибка входа');
      }
    }
  };

  return (
    <div className="auth-modal-overlay" onClick={onClose}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <button className="auth-modal-close" onClick={onClose}>×</button>
        
        <h2 className="auth-modal-title">
          {isLogin ? '🔐 Вход' : '📝 Регистрация'}
        </h2>
        
        {error && (
          <div className="auth-error">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              placeholder="👤 Ваше имя"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="auth-input"
            />
          )}
          
          <input
            type="email"
            placeholder="📧 Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className="auth-input"
          />
          
          <input
            type="password"
            placeholder="🔑 Пароль"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
            minLength={6}
            className="auth-input"
          />
          
          {!isLogin && (
            <input
              type="password"
              placeholder="🔑 Подтвердите пароль"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              required
              className="auth-input"
            />
          )}

          <button type="submit" className="auth-submit-btn">
            {isLogin ? '🔓 Войти' : '📝 Зарегистрироваться'}
          </button>
        </form>

        <p className="auth-toggle">
          {isLogin ? 'Нет аккаунта? ' : 'Уже есть аккаунт? '}
          <span 
            className="auth-toggle-link"
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
              setFormData({ name: '', email: '', password: '', confirmPassword: '' });
            }}
          >
            {isLogin ? 'Зарегистрироваться' : 'Войти'}
          </span>
        </p>

        {isLogin && (
          <div className="auth-demo">
            <p>🔑 Демо-админ:</p>
            <p><strong>Email:</strong> admin@magdag.kg</p>
            <p><strong>Пароль:</strong> admin123</p>
          </div>
        )}
      </div>
    </div>
  );
}