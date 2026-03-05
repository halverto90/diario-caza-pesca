import React from 'react';
import { motion } from 'framer-motion';
import { User as UserIcon, Navigation as NavIcon, Settings, ChevronRight } from 'lucide-react';

const ProfilePage = () => {
    const userName = 'Alberto';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="main-content"
            style={{ textAlign: 'center' }}
        >
            <div style={{ marginTop: '40px', marginBottom: '32px' }}>
                <div style={{ width: '120px', height: '120px', margin: '0 auto', borderRadius: '50%', background: 'var(--glass-bg)', border: '2px solid var(--primary-orange)', padding: '4px', position: 'relative' }}>
                    <img src={`https://ui-avatars.com/api/?name=${userName}&size=120&background=f27f0d&color=fff`} style={{ width: '100%', borderRadius: '50%' }} alt="Profile" />
                    <div style={{ position: 'absolute', bottom: '0', right: '0', background: 'var(--primary-orange)', padding: '6px', borderRadius: '50%', border: '4px solid var(--bg-black)' }}>
                        <Settings size={14} color="#000" />
                    </div>
                </div>
                <h1 className="serif" style={{ marginTop: '20px', fontSize: '28px', textTransform: 'capitalize' }}>{userName}</h1>
                <p style={{ color: 'var(--text-dim)', fontSize: '14px' }}>Cazador y pescador profesional</p>
            </div>

            <div className="glass-card" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '8px', padding: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '12px', borderRadius: '12px', cursor: 'pointer', transition: 'background 0.3s' }}>
                    <div style={{ background: 'var(--primary-orange-glow)', padding: '10px', borderRadius: '10px', color: 'var(--primary-orange)' }}>
                        <UserIcon size={20} />
                    </div>
                    <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '14px', fontWeight: '600' }}>Datos Personales</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>alberto.hunting@gmail.com</div>
                    </div>
                    <ChevronRight size={16} color="var(--text-dim)" />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '12px', borderRadius: '12px', cursor: 'pointer', transition: 'background 0.3s' }}>
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '10px', color: '#fff' }}>
                        <NavIcon size={20} />
                    </div>
                    <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '14px', fontWeight: '600' }}>Zonas Favoritas</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Gestiona tus cotos y pantanos</div>
                    </div>
                    <ChevronRight size={16} color="var(--text-dim)" />
                </div>
            </div>

            <p style={{ marginTop: '40px', fontSize: '10px', color: 'var(--text-dim)', opacity: 0.5 }}>DIARIO PRO v1.0.0 - HECHO CON ❤️ EN EXTREMADURA</p>
        </motion.div>
    );
};

export default ProfilePage;
