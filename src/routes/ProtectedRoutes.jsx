import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../store/authStore';


export default function ProtectedRoute() {
const isAuthed = useAuth((s) => s.isAuthed());
return isAuthed ? <Outlet /> : <Navigate to="/login" replace />;
}