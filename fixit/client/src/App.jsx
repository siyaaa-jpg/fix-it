import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import Home from './pages/Home.jsx';
import Services from './pages/Services.jsx';
import ProviderDetail from './pages/ProviderDetail.jsx';
import Booking from './pages/Booking.jsx';
import MyBookings from './pages/MyBookings.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import ProviderDashboard from './pages/ProviderDashboard.jsx';

export default function App() {
  const location = useLocation();
  // Auth screens use a full-bleed split layout (no global footer).
  const isAuthScreen = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/providers/:id" element={<ProviderDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/book/:serviceId"
            element={<ProtectedRoute><Booking /></ProtectedRoute>}
          />
          <Route
            path="/bookings"
            element={<ProtectedRoute><MyBookings /></ProtectedRoute>}
          />
          <Route
            path="/dashboard"
            element={<ProtectedRoute requireProvider><ProviderDashboard /></ProtectedRoute>}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isAuthScreen && <Footer />}
    </div>
  );
}

function NotFound() {
  return (
    <div className="container section center">
      <h1>404</h1>
      <p>We couldn’t find that page.</p>
      <a className="btn btn-primary" href="/">Back home</a>
    </div>
  );
}
