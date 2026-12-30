import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import Home from './pages/public/Home'
import Login from './pages/public/Login'
import FarmerDashboard from './pages/public/FarmerDashboard'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/login" element={<PublicLayout><Login /></PublicLayout>} />
        <Route path="/farmer/dashboard" element={<PublicLayout><FarmerDashboard /></PublicLayout>} />
      </Routes>
    </BrowserRouter>
  )
}