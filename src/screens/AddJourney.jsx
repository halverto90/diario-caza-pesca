import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Plus, Minus, Check } from 'lucide-react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const AddJourney = () => {
    const [type, setType] = useState('caza');
    const [species, setSpecies] = useState('');
    const [catches, setCatches] = useState(0);
    const [location, setLocation] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!species || !location) return;

        setLoading(true);
        try {
            await addDoc(collection(db, 'journeys'), {
                type,
                species,
                catches,
                location,
                date,
                createdAt: serverTimestamp()
            });
            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);

            // Reset form
            setSpecies('');
            setCatches(0);
            setLocation('');
        } catch (err) {
            console.error("Error adding journey: ", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="main-content"
        >
            <header style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '24px' }} className="serif">Nueva Jornada</h1>
                <p style={{ color: 'var(--text-dim)', fontSize: '14px' }}>Registra tus logros del día</p>
            </header>

            <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', background: 'var(--glass-bg)', padding: '4px', borderRadius: '12px' }}>
                <button
                    onClick={() => setType('caza')}
                    style={{
                        flex: 1,
                        padding: '12px',
                        borderRadius: '10px',
                        border: 'none',
                        background: type === 'caza' ? 'var(--primary-orange)' : 'transparent',
                        color: type === 'caza' ? '#000' : '#fff',
                        fontWeight: '600',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer'
                    }}
                >Caza</button>
                <button
                    onClick={() => setType('pesca')}
                    style={{
                        flex: 1,
                        padding: '12px',
                        borderRadius: '10px',
                        border: 'none',
                        background: type === 'pesca' ? 'var(--primary-orange)' : 'transparent',
                        color: type === 'pesca' ? '#000' : '#fff',
                        fontWeight: '600',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer'
                    }}
                >Pesca</button>
            </div>

            <div className="glass-card">
                {success && (
                    <div style={{ background: '#4ade80', color: '#000', padding: '12px', borderRadius: '8px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', fontSize: '14px' }}>
                        <Check size={16} /> ¡Jornada guardada correctamente!
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Especie</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="Ej: Corzo, Jabalí, Trucha..."
                            value={species}
                            onChange={(e) => setSpecies(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Número de capturas</label>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <button
                                type="button"
                                onClick={() => setCatches(Math.max(0, catches - 1))}
                                style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', color: '#fff', cursor: 'pointer' }}>
                                <Minus size={16} />
                            </button>
                            <span style={{ fontSize: '20px', fontWeight: '700', minWidth: '30px', textAlign: 'center' }}>{catches}</span>
                            <button
                                type="button"
                                onClick={() => setCatches(catches + 1)}
                                style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-orange)', border: 'none', color: '#000', cursor: 'pointer' }}>
                                <Plus size={16} />
                            </button>
                        </div>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Fecha</label>
                        <input
                            type="date"
                            className="form-input"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Lugar</label>
                        <div style={{ position: 'relative' }}>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Provincia, monte o pantano..."
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                required
                            />
                            <MapPin size={18} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="btn-primary"
                        style={{ width: '100%', marginTop: '16px', opacity: loading ? 0.7 : 1 }}
                        disabled={loading}
                    >
                        {loading ? 'Guardando...' : 'Publicar Jornada'}
                    </button>
                </form>
            </div>
        </motion.div>
    );
};

export default AddJourney;
