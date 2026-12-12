import { Routes, Route, Navigate } from 'react-router-dom'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { ProfilePage } from './pages/ProfilePage'
import { ProtectedRoute } from './components/ProtectedRoute'
import { useAuth } from './hooks/useAuth'

export default function App() {
    const { user, loading, sessionError } = useAuth()
    if (loading) return <p>Загрузка...</p>
    if (sessionError) return <p role="alert">{sessionError}</p>
    return <Routes>
        <Route path="/" element={<Navigate to="/profile" replace />} />
        <Route path="/login" element={user ?
            <Navigate to="/profile" replace /> : <LoginPage />} />
        <Route path="/register" element={user ?
            <Navigate to="/profile" replace /> : <RegisterPage />} />
        <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<ProfilePage />} />
        </Route>
        <Route path="*" element={<p>Страница не найдена</p>} />
    </Routes>
}
