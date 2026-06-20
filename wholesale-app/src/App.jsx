import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppContext } from './context/AppContext';
import Welcome from './components/Welcome';
import MainLayout from './components/MainLayout';
import Home from './views/Home';
import ShopView from './views/ShopView';
import Products from './views/Products';
import Orders from './views/Orders';
import Profile from './views/Profile';

function App() {
  const { user } = useContext(AppContext);

  if (!user) {
    return <Welcome />;
  }

  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/shop/:shopName" element={<ShopView />} />
          <Route path="/products" element={<Products />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
