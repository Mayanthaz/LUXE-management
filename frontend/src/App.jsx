import { BrowserRouter as Router, Routes, Route, Link, useNavigate, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import HotelDetails from './pages/HotelDetails';
import Payment from './pages/Payment';
import AdminDashboard from './pages/AdminDashboard';
import MyBookings from './pages/MyBookings';

const NavBar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Clean navbar for unauthenticated users
  if (!user) return (
    <nav className="navbar container">
      <span className="nav-brand">LUXE.</span>
    </nav>
  );

  return (
    <nav className="navbar container">
      <Link to="/hotels" className="nav-brand">LUXE.</Link>
      <div className="nav-links">
        {user.role === 'ADMIN' ? (
          <Link to="/admin" className="nav-link">Dashboard</Link>
        ) : (
          <>
            <Link to="/hotels" className="nav-link">Hotels</Link>
            <Link to="/my-bookings" className="nav-link">My Bookings</Link>
          </>
        )}
        <span className="nav-link" style={{ color: '#999' }}>|</span>
        <span className="nav-link">{user.username}</span>
        <button onClick={handleLogout} className="btn btn-secondary text-sm">Logout</button>
      </div>
    </nav>
  );
};

// Protected Route Component
const RequireAuth = ({ children }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/" replace />;
  }
  return children;
};

// Admin Route Component
const RequireAdmin = ({ children }) => {
  const { user } = useAuth();
  if (!user || user.role !== 'ADMIN') {
    return <Navigate to="/hotels" replace />;
  }
  return children;
};

const AppContent = () => {
  const { user } = useAuth();

  return (
    <>
      <NavBar />
      <Routes>
        {/* Landing IS Sign In */}
        <Route path="/" element={user ? <Navigate to="/hotels" replace /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to="/hotels" replace /> : <Register />} />

        {/* Protected Routes */}
        <Route path="/hotels" element={
          <RequireAuth>
            <Home />
          </RequireAuth>
        } />
        <Route path="/hotel/:id" element={
          <RequireAuth>
            <HotelDetails />
          </RequireAuth>
        } />
        <Route path="/payment/:bookingId" element={
          <RequireAuth>
            <Payment />
          </RequireAuth>
        } />
        <Route path="/my-bookings" element={
          <RequireAuth>
            <MyBookings />
          </RequireAuth>
        } />

        {/* Admin Routes */}
        <Route path="/admin" element={
          <RequireAdmin>
            <AdminDashboard />
          </RequireAdmin>
        } />
      </Routes>
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <AppContent />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
