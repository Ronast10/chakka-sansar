import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Vehicles from './pages/Vehicles'
import Compare from './pages/Compare'
import NotFound from './pages/NotFound'
import VehicleDetail from './pages/VehicleDetail'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/vehicles/:id" element={<VehicleDetail />} />
      </Route>
    </Routes>
  )
}