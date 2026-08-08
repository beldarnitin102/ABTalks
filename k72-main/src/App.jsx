import { Route, Routes, Navigate, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navigation/Navbar'
import FullScreenNav from './components/Navigation/FullScreenNav'
import Landing from "./pages/Landing.jsx";
import TrackDetail from "./pages/TrackDetail.jsx";

import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ChallengeDay from "./pages/ChallengeDay.jsx";
import { api } from "./lib/api.js";

function RequireAuth({ children }) {
  const location = useLocation();

  if (!api.isLoggedIn()) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}


const App = () => {
  return (
    <div className='overflow-x-hidden'>
      <Navbar />
      <FullScreenNav />
      <Routes>
        <Route path='/' element={<Home />} />
      <Route path="/landing" element={<Landing />} />
      {/* Auth */}
      <Route path="/login" element={<Login />} />

      {/* Dashboard */}
      <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />

      {/* Tracks */}
      <Route
        path="/tracks/:slug"
        element={<TrackDetail />}
      />

      {/* Challenge days */}
      <Route
        path="/day/:n"
        element={<RequireAuth><ChallengeDay /></RequireAuth>}
      />
      </Routes>
    </div>
  )
}

export default App