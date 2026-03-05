import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Clock, Calendar } from 'lucide-react';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';

const Dashboard = () => {
    const [lastJourneys, setLastJourneys] = useState([]);
    const [stats, setStats] = useState({ totalCatches: 0, totalDays: 0 });

    useEffect(() => {
        const q = query(
            collection(db, 'journeys'),
            orderBy('date', 'desc'),
            limit(3)
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setLastJourneys(docs);

            setStats({
                totalCatches: docs.reduce((acc, curr) => acc + (parseInt(curr.catches) || 0), 0),
                totalDays: docs.length
            });
        });

        return () => unsubscribe();
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="main-content"
        >
            <header style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '28px' }}>Hola, <span className="serif" style={{ color: 'var(--primary-orange)' }}>Alberto</span></h1>
                    <p style={{ color: 'var(--text-dim)', fontSize: '14px' }}>Listo para tu próxima aventura</p>
                </div>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--glass-bg)', border: '1px solid var(--primary-orange)', padding: '2px' }}>
                    <img src="https://ui-avatars.com/api/?name=Alberto&background=f27f0d&color=fff" style={{ width: '100%', borderRadius: '50%' }} alt="Avatar" />
                </div>
            </header>

            <section className="dashboard-stats" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
                <div className="glass-card" style={{ padding: '20px' }}>
                    <div style={{ color: 'var(--primary-orange)', marginBottom: '8px' }}><Trophy size={20} /></div>
                    <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.totalCatches}</div>
                    <div style={{ color: 'var(--text-dim)', fontSize: '12px' }}>Capturas (últimas)</div>
                </div>
                <div className="glass-card" style={{ padding: '20px' }}>
                    <div style={{ color: 'var(--primary-orange)', marginBottom: '8px' }}><Clock size={20} /></div>
                    <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.totalDays}</div>
                    <div style={{ color: 'var(--text-dim)', fontSize: '12px' }}>Jornadas registradas</div>
                </div>
            </section>

            <section style={{ marginBottom: '32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h2 style={{ fontSize: '20px' }}>Últimas Jornadas</h2>
                    <span style={{ color: 'var(--primary-orange)', fontSize: '14px' }}>Ver todas</span>
                </div>

                {lastJourneys.length === 0 ? (
                    <div className="glass-card" style={{ textAlign: 'center', padding: '40px 20px', borderStyle: 'dashed' }}>
                        <p style={{ color: 'var(--text-dim)' }}>Aún no has registrado ninguna jornada.</p>
                        <p style={{ color: 'var(--primary-orange)', fontSize: '14px', marginTop: '8px' }}>¡Empieza hoy mismo!</p>
                    </div>
                ) : (
                    lastJourneys.map((j) => (
                        <div key={j.id} className="glass-card" style={{ padding: '0', marginBottom: '16px' }}>
                            <div style={{
                                height: '160px',
                                width: '100%',
                                background: `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.5)), url(${j.imageUrl || 'https://images.unsplash.com/photo-1549247796-01d782787747?q=80&w=600&auto=format&fit=crop'}) center/cover`
                            }}></div>
                            <div style={{ padding: '16px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div>
                                        <h3 style={{ fontSize: '18px', marginBottom: '4px' }}>{j.species} - {j.location}</h3>
                                        <p style={{ color: 'var(--text-dim)', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <Calendar size={12} /> {j.date} | {j.catches} capturas
                                        </p>
                                    </div>
                                    <div style={{
                                        background: j.type === 'caza' ? 'var(--primary-orange)' : '#3b82f6',
                                        color: '#000',
                                        padding: '2px 8px',
                                        borderRadius: '4px',
                                        fontSize: '10px',
                                        fontWeight: '700',
                                        textTransform: 'uppercase'
                                    }}>{j.type}</div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </section>
        </motion.div>
    );
};

export default Dashboard;
