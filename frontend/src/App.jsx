import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux'; // 👈 НУЖНО ИМПОРТИРОВАТЬ useSelector
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Admin from './pages/Admin';
import Cart from './pages/Cart';

function App() {
  // Компонент для защиты маршрута
  function ProtectedRoute({ children }) {
    const auth = useSelector(state => state.auth);
    
    if (!auth.isAuthenticated || auth.user?.role !== 'admin') {
      return <Navigate to="/" />;
    }
    
    return children;
  }

  // Массив маршрутов — как ты хотел!
  const mainRoutes = [
    {
      id: 1,
      element: <Home />,
      path: '/',
    },
    {
      id: 2,
      element: (
        <ProtectedRoute>
          <Admin />
        </ProtectedRoute>
      ),
      path: '/admin',
    },
    {
      id: 3,
      element: <Cart />,
      path: '/cart',
    },
  ];

  return (
    <>
      <Header />
      <Routes>
        {mainRoutes.map((route) => (
          <Route key={route.id} path={route.path} element={route.element} />
        ))}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;