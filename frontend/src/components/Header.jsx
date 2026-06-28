
// import { Link, useLocation } from 'react-router-dom';
// import { useSelector, useDispatch } from 'react-redux';
// import { useState, useEffect } from 'react';
// import { logout } from '../store/slices/authSlice';
// import AuthModal from './AuthModal';

// export default function Header() {
//   const cart = useSelector(state => state.cart);
//   const auth = useSelector(state => state.auth);
//   const dispatch = useDispatch();
//   const location = useLocation();
//   const [showAuthModal, setShowAuthModal] = useState(false);
//   const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
  
//   const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 768);
//       if (window.innerWidth > 768) {
//         setIsMenuOpen(false);
//       }
//     };
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   const handleLogout = () => {
//     dispatch(logout());
//     setIsMenuOpen(false);
//   };

//   const isActive = (path) => location.pathname === path;

//   return (
//     <>
//       {/* Верхний хедер */}
//       <header className="header">
//         <Link to="/" className="logo">🍕 MagDag</Link>
        
//         {/* Десктопная навигация */}
//         {!isMobile && (
//           <nav className="desktop-nav">
//             <Link to="/" className={isActive('/') ? 'active' : ''}>Меню</Link>
//             {auth.isAuthenticated && auth.user?.role === 'admin' && (
//               <Link to="/admin" className={isActive('/admin') ? 'active' : ''}>Админка</Link>
//             )}
//           </nav>
//         )}

//         <div className="header-actions">
//           {/* Корзина - только на десктопе, на мобильных она внизу */}
//           {!isMobile && (
//             <Link to="/cart" className="cart-btn">
//               🛒
//               <span>Корзина</span>
//               {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
//             </Link>
//           )}

//           {/* Десктоп: вход/выход */}
//           {!isMobile && (
//             <>
//               {auth.isAuthenticated ? (
//                 <div className="user-menu">
//                   <span className="user-name">
//                     {auth.user?.name || 'Пользователь'}
//                     {auth.user?.role === 'admin' && ' 👑'}
//                   </span>
//                   <button onClick={handleLogout} className="logout-btn">
//                     Выйти
//                   </button>
//                 </div>
//               ) : (
//                 <button 
//                   className="login-btn"
//                   onClick={() => setShowAuthModal(true)}
//                 >
//                   👤 Войти
//                 </button>
//               )}
//             </>
//           )}

//           {/* Мобильный: бургер-меню и иконка входа */}
//           {isMobile && (
//             <>
//               {!auth.isAuthenticated && (
//                 <button 
//                   className="mobile-login-icon"
//                   onClick={() => setShowAuthModal(true)}
//                 >
//                   👤
//                 </button>
//               )}
//               <button 
//                 className="burger-menu"
//                 onClick={() => setIsMenuOpen(!isMenuOpen)}
//                 aria-label="Меню"
//               >
//                 <span className={`burger-line ${isMenuOpen ? 'active' : ''}`}></span>
//                 <span className={`burger-line ${isMenuOpen ? 'active' : ''}`}></span>
//                 <span className={`burger-line ${isMenuOpen ? 'active' : ''}`}></span>
//               </button>
//             </>
//           )}
//         </div>
//       </header>

//       {/* Мобильное выпадающее меню (бургер) */}
//       {isMobile && isMenuOpen && (
//         <div className="mobile-dropdown">
//           <Link to="/" onClick={() => setIsMenuOpen(false)}>
//             🏠 Главная
//           </Link>
//           <Link to="/#menu" onClick={() => setIsMenuOpen(false)}>
//             🍕 Меню
//           </Link>
//           <Link to="/cart" onClick={() => setIsMenuOpen(false)}>
//             🛒 Корзина {cartCount > 0 && `(${cartCount})`}
//           </Link>
//           {auth.isAuthenticated && auth.user?.role === 'admin' && (
//             <Link to="/admin" onClick={() => setIsMenuOpen(false)}>
//               🛠️ Админка
//             </Link>
//           )}
//           {auth.isAuthenticated ? (
//             <button onClick={handleLogout} className="mobile-logout-btn">
//               🚪 Выйти
//             </button>
//           ) : (
//             <button 
//               onClick={() => {
//                 setShowAuthModal(true);
//                 setIsMenuOpen(false);
//               }} 
//               className="mobile-login-btn"
//             >
//               👤 Войти
//             </button>
//           )}
//         </div>
//       )}

//       {/* Нижняя навигация - только на мобильных */}
//       {isMobile && (
//         <nav className="bottom-nav">
//           <Link to="/" className={`nav-item ${isActive('/') ? 'active' : ''}`}>
//             <span className="nav-icon">🏠</span>
//             <span className="nav-label">Главная</span>
//           </Link>
          
//           <Link to="/#menu" className={`nav-item ${isActive('/menu') ? 'active' : ''}`}>
//             <span className="nav-icon">🍕</span>
//             <span className="nav-label">Меню</span>
//           </Link>
          
//           <Link to="/cart" className={`nav-item ${isActive('/cart') ? 'active' : ''}`}>
//             <span className="nav-icon">🛒</span>
//             <span className="nav-label">Корзина</span>
//             {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
//           </Link>

//           {auth.isAuthenticated && auth.user?.role === 'admin' && (
//             <Link to="/admin" className={`nav-item ${isActive('/admin') ? 'active' : ''}`}>
//               <span className="nav-icon">🛠️</span>
//               <span className="nav-label">Админ</span>
//             </Link>
//           )}
//         </nav>
//       )}

//       <AuthModal 
//         isOpen={showAuthModal} 
//         onClose={() => setShowAuthModal(false)} 
//       />
//     </>
//   );
// }


import { Link, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useState, useEffect } from 'react';
import { logout } from '../store/slices/authSlice';
import AuthModal from './AuthModal';

export default function Header() {
  const cart = useSelector(state => state.cart);
  const auth = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const location = useLocation();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    setIsMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header className="header">
        <Link to="/" className="logo">
          🍕 <span className="logo-green">Mag</span><span className="logo-orange">Dag</span>
        </Link>
        
        {!isMobile && (
          <nav className="desktop-nav">
            <Link to="/" className={isActive('/') ? 'active' : ''}>Меню</Link>
           
            {auth.isAuthenticated && auth.user?.role === 'admin' && (
              <Link to="/admin" className={isActive('/admin') ? 'active' : ''}>Админка</Link>
            )}
          </nav>
        )}

        <div className="header-actions">
          {!isMobile && (
            <Link to="/cart" className="cart-btn">
              🛒 Корзина
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          )}

          {!isMobile && (
            <>
              {auth.isAuthenticated ? (
                <div className="user-menu">
                  <span className="user-name">
                    {auth.user?.name || 'Пользователь'}
                    {auth.user?.role === 'admin' && ' 👑'}
                  </span>
                  <button onClick={handleLogout} className="logout-btn">Выйти</button>
                </div>
              ) : (
                <button className="login-btn" onClick={() => setShowAuthModal(true)}>
                  👤 Войти
                </button>
              )}
            </>
          )}

          {isMobile && (
            <>
              {!auth.isAuthenticated && (
                <button className="mobile-login-icon" onClick={() => setShowAuthModal(true)}>
                  👤
                </button>
              )}
              <button className="burger-menu" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                <span className={`burger-line ${isMenuOpen ? 'active' : ''}`}></span>
                <span className={`burger-line ${isMenuOpen ? 'active' : ''}`}></span>
                <span className={`burger-line ${isMenuOpen ? 'active' : ''}`}></span>
              </button>
            </>
          )}
        </div>
      </header>

      {isMobile && isMenuOpen && (
        <div className="mobile-dropdown">
          <Link to="/" onClick={() => setIsMenuOpen(false)}>🏠 Главная</Link>
          <Link to="/#menu" onClick={() => setIsMenuOpen(false)}>🍕 Меню</Link>
          <Link to="/#hits" onClick={() => setIsMenuOpen(false)}>🔥 Хиты</Link>
          <Link to="/cart" onClick={() => setIsMenuOpen(false)}>🛒 Корзина {cartCount > 0 && `(${cartCount})`}</Link>
          {auth.isAuthenticated && auth.user?.role === 'admin' && (
            <Link to="/admin" onClick={() => setIsMenuOpen(false)}>🛠️ Админка</Link>
          )}
          {auth.isAuthenticated ? (
            <button onClick={handleLogout} className="mobile-logout-btn">🚪 Выйти</button>
          ) : (
            <button onClick={() => { setShowAuthModal(true); setIsMenuOpen(false); }} className="mobile-login-btn">
              👤 Войти
            </button>
          )}
        </div>
      )}

      {isMobile && (
        <nav className="bottom-nav">
          <Link to="/" className={`nav-item ${isActive('/') ? 'active' : ''}`}>
            <span className="nav-icon">🏠</span>
            <span className="nav-label">Главная</span>
          </Link>
          <Link to="/#menu" className={`nav-item ${isActive('/menu') ? 'active' : ''}`}>
            <span className="nav-icon">🍕</span>
            <span className="nav-label">Меню</span>
          </Link>
          <Link to="/#hits" className={`nav-item ${isActive('/hits') ? 'active' : ''}`}>
            <span className="nav-icon">🔥</span>
            <span className="nav-label">Хиты</span>
          </Link>
          <Link to="/cart" className={`nav-item ${isActive('/cart') ? 'active' : ''}`}>
            <span className="nav-icon">🛒</span>
            <span className="nav-label">Корзина</span>
            {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
          </Link>
          {auth.isAuthenticated && auth.user?.role === 'admin' && (
            <Link to="/admin" className={`nav-item ${isActive('/admin') ? 'active' : ''}`}>
              <span className="nav-icon">🛠️</span>
              <span className="nav-label">Админ</span>
            </Link>
          )}
        </nav>
      )}

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  );
}








////

// src/components/Header.jsx
// import { Link, useLocation } from 'react-router-dom';
// import { useSelector, useDispatch } from 'react-redux';
// import { useState, useEffect } from 'react';
// import { logout } from '../store/slices/authSlice';
// import AuthModal from './AuthModal';

// export default function Header() {
//   const cart = useSelector(state => state.cart);
//   const auth = useSelector(state => state.auth);
//   const dispatch = useDispatch();
//   const location = useLocation();
//   const [showAuthModal, setShowAuthModal] = useState(false);
//   const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
  
//   const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 768);
//       if (window.innerWidth > 768) {
//         setIsMenuOpen(false);
//       }
//     };
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   const handleLogout = () => {
//     dispatch(logout());
//     setIsMenuOpen(false);
//   };

//   const isActive = (path) => location.pathname === path;

//   return (
//     <>
//       <header className="header">
//         <Link to="/" className="logo">
//           <span className="logo-green">Mag</span>
//           <span className="logo-orange">Dag</span>
//         </Link>
        
//         {!isMobile && (
//           <nav className="desktop-nav">
//             <Link to="/#menu" className={isActive('/menu') ? 'active' : ''}>Меню</Link>
//             <Link to="/#hits" className={isActive('/hits') ? 'active' : ''}>Хиты</Link>
//             {auth.isAuthenticated && auth.user?.role === 'admin' && (
//               <Link to="/admin" className={isActive('/admin') ? 'active' : ''}>Админка</Link>
//             )}
//           </nav>
//         )}

//         <div className="header-actions">
//           {!isMobile && (
//             <Link to="/cart" className="cart-btn">
//               🛒 Корзина
//               {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
//             </Link>
//           )}

//           {!isMobile && (
//             <>
//               {auth.isAuthenticated ? (
//                 <div className="user-menu">
//                   <span className="user-name">
//                     {auth.user?.name || 'Пользователь'}
//                     {auth.user?.role === 'admin' && ' 👑'}
//                   </span>
//                   <button onClick={handleLogout} className="logout-btn">Выйти</button>
//                 </div>
//               ) : (
//                 <button className="login-btn" onClick={() => setShowAuthModal(true)}>
//                   👤 Войти
//                 </button>
//               )}
//             </>
//           )}

//           {isMobile && (
//             <>
//               {!auth.isAuthenticated && (
//                 <button className="mobile-login-icon" onClick={() => setShowAuthModal(true)}>
//                   👤
//                 </button>
//               )}
//               <button className="burger-menu" onClick={() => setIsMenuOpen(!isMenuOpen)}>
//                 <span className={`burger-line ${isMenuOpen ? 'active' : ''}`}></span>
//                 <span className={`burger-line ${isMenuOpen ? 'active' : ''}`}></span>
//                 <span className={`burger-line ${isMenuOpen ? 'active' : ''}`}></span>
//               </button>
//             </>
//           )}
//         </div>
//       </header>

//       {isMobile && isMenuOpen && (
//         <div className="mobile-dropdown">
//           <Link to="/" onClick={() => setIsMenuOpen(false)}>🏠 Главная</Link>
//           <Link to="/#menu" onClick={() => setIsMenuOpen(false)}>🍕 Меню</Link>
//           <Link to="/#hits" onClick={() => setIsMenuOpen(false)}>🔥 Хиты</Link>
//           <Link to="/cart" onClick={() => setIsMenuOpen(false)}>🛒 Корзина {cartCount > 0 && `(${cartCount})`}</Link>
//           {auth.isAuthenticated && auth.user?.role === 'admin' && (
//             <Link to="/admin" onClick={() => setIsMenuOpen(false)}>🛠️ Админка</Link>
//           )}
//           {auth.isAuthenticated ? (
//             <button onClick={handleLogout} className="mobile-logout-btn">🚪 Выйти</button>
//           ) : (
//             <button onClick={() => { setShowAuthModal(true); setIsMenuOpen(false); }} className="mobile-login-btn">
//               👤 Войти
//             </button>
//           )}
//         </div>
//       )}

//       {isMobile && (
//         <nav className="bottom-nav">
//           <Link to="/" className={`nav-item ${isActive('/') ? 'active' : ''}`}>
//             <span className="nav-icon">🏠</span>
//             <span className="nav-label">Главная</span>
//           </Link>
//           <Link to="/#menu" className={`nav-item ${isActive('/menu') ? 'active' : ''}`}>
//             <span className="nav-icon">🍕</span>
//             <span className="nav-label">Меню</span>
//           </Link>
//           <Link to="/#hits" className={`nav-item ${isActive('/hits') ? 'active' : ''}`}>
//             <span className="nav-icon">🔥</span>
//             <span className="nav-label">Хиты</span>
//           </Link>
//           <Link to="/cart" className={`nav-item ${isActive('/cart') ? 'active' : ''}`}>
//             <span className="nav-icon">🛒</span>
//             <span className="nav-label">Корзина</span>
//             {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
//           </Link>
//           {auth.isAuthenticated && auth.user?.role === 'admin' && (
//             <Link to="/admin" className={`nav-item ${isActive('/admin') ? 'active' : ''}`}>
//               <span className="nav-icon">🛠️</span>
//               <span className="nav-label">Админ</span>
//             </Link>
//           )}
//         </nav>
//       )}

//       <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
//     </>
//   );
// }