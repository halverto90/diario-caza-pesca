import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await login(email, password);
        } catch (err) {
            setError('Credenciales inválidas o acceso denegado.');
            console.error(err);
        }
    };

    return (
        <div className="main-content" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '100vh', paddingBottom: '0' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card"
                style={{ padding: '32px' }}
            >
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <h1 className="serif" style={{ fontSize: '28px', color: 'var(--primary-orange)', marginBottom: '8px' }}>Diario Pro</h1>
                    <p style={{ color: 'var(--text-dim)' }}>Inicia sesión para continuar</p>
                </div>

                <form onSubmit={handleSubmit}>
                    {error && <p style={{ color: '#ef4444', fontSize: '12px', marginBottom: '16px', textAlign: 'center' }}>{error}</p>}
                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            className="form-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="tu@email.com"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Contraseña</label>
                        <input
                            type="password"
                            className="form-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>
                    <button className="btn-primary" style={{ width: '100%', marginTop: '16px' }}>
                        Entrar
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '24px', opacity: 0.5 }}>
                    <p style={{ color: 'var(--text-dim)', fontSize: '12px' }}>Acceso restringido a miembros autorizados.</p>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
