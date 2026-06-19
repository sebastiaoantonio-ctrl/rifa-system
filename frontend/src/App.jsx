import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Rifas from './pages/Rifas'
import RifaDetalhe from './pages/RifaDetalhe'
import Participantes from './pages/Participantes'
import Financeiro from './pages/Financeiro'
import Sorteio from './pages/Sorteio'

function PrivateRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="flex items-center justify-center h-screen text-gray-500">Carregando...</div>
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="rifas" element={<Rifas />} />
            <Route path="rifas/:id" element={<RifaDetalhe />} />
            <Route path="participantes" element={<Participantes />} />
            <Route path="financeiro" element={<Financeiro />} />
            <Route path="sorteio" element={<Sorteio />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
