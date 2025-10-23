import { useNavigate } from 'react-router-dom'
import { tokenstore } from '../auth/tokenstore'
import './Navbar.css'

export default function Navbar() {
    const navigate = useNavigate()
    const role = tokenstore.getRole()

    const handleLogout = () => {
        tokenstore.clear()
        tokenstore.clearRole()
        navigate('/login')
    }

    return (
        <nav className="navbar">
            <h1 className="navbar-title">Hospital Management</h1>
            <div className="navbar-actions">
                <span className="role-chip">Role: {role || 'Unknown'}</span>
                <button className="navbar-button" onClick={() => navigate('/admin/doctors')}>
                    Doctors
                </button>
                {role === 'Admin' && (
                    <button className="navbar-button" onClick={() => navigate('/admin/doctorpost')}>
                        Add Doctor
                    </button>
                )}
                <button className="navbar-button" onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </nav>
    )
}