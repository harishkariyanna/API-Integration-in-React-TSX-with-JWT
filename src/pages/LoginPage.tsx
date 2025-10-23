import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/auth.api'
import { tokenstore } from '../auth/tokenstore'
import './LoginPage.css'

interface LoginProps {
    onLogin?: () => void
}

export default function Login({ onLogin }: LoginProps) {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const nav = useNavigate()

    const onSubmit = async (e: FormEvent) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        
        try {
            const response = await login({ username, password })
            const token = response.token
            const role = response.role
            
            tokenstore.set(token)
            tokenstore.setRole(role ?? null)
            
            if (onLogin) {
                onLogin()
            } else {
                if (role === "Admin") {
                    nav("/admin/doctors", {replace: true})
                } else {
                    nav("/doctor/doctors", {replace: true})
                }
            }
        } catch (err) {
            setError('Invalid username or password')
            console.error('Login failed', err)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="hospital-icon">🏥</div>
                <h1 className="login-title">Hospital Management</h1>
                <p className="login-subtitle">Sign in to your account</p>
                
                <form className="login-form" onSubmit={onSubmit}>
                    <div className="form-group">
                        <input 
                            type="text" 
                            className="form-input"
                            placeholder="Username"
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <input 
                            type="password" 
                            className="form-input"
                            placeholder="Password"
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    
                    <button 
                        type="submit" 
                        className="login-btn"
                        disabled={loading}
                    >
                        {loading ? 'Signing In...' : 'Sign In'}
                    </button>
                    
                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}
                </form>
            </div>
        </div>
    )
}