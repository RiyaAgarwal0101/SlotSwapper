import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Signup from './components/Auth/Signup';
import Login from './components/Auth/Login';
import CalendarView from './components/CalendarView';
import MarketplaceView from './components/MarketplaceView';
import NotificationsView from './components/NotificationsView';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthContext } from './context/AuthContext';

const App = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <BrowserRouter>
      <nav>
        {user ? (
          <>
            <Link to="/">Calendar</Link> |{" "}
            <Link to="/marketplace">Marketplace</Link> |{" "}
            <Link to="/notifications">Requests</Link> |{" "}
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link> |{" "}
            <Link to="/signup">Sign Up</Link>
          </>
        )}
      </nav>

      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><CalendarView /></ProtectedRoute>} />
        <Route path="/marketplace" element={<ProtectedRoute><MarketplaceView /></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute><NotificationsView /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
