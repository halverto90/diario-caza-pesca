import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlusSquare, Calendar, CheckCircle, Download, Upload, Loader2, Eye, AlertCircle, Clock } from 'lucide-react';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebase';
import { format, isBefore, addDays, parseISO, differenceInDays } from 'date-fns';

const LicenseCard = ({ id, title, region, color, data, onUpload, onDateUpdate }) => {
    const fileInputRef = useRef(null);
    const [isUploading, setIsUploading] = useState(false);

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsUploading(true);
        try {
            const storageRef = ref(storage, `licenses/${id}_${Date.now()}_${file.name}`);
            await uploadBytes(storageRef, file);
            const url = await getDownloadURL(storageRef);
            await onUpload(id, { url, fileName: file.name, uploadedAt: new Date().toISOString() });
        } catch (err) {
            console.error("Error uploading license:", err);
        } finally {
            setIsUploading(false);
        }
    };

    const expirationDate = data?.expiryDate ? parseISO(data.expiryDate) : null;
    const isExpired = expirationDate ? isBefore(expirationDate, new Date()) : false;
    const isExpiringSoon = expirationDate ? differenceInDays(expirationDate, new Date()) <= 30 && !isExpired : false;

    return (
        <div className="wallet-card" style={{
            background: color,
            zIndex: 10,
            marginBottom: '24px',
            height: 'auto',
            minHeight: '180px'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '16px' }}>{title}</h3>
                {isExpired ? (
                    <div style={{ background: '#ef4444', color: '#fff', fontSize: '10px', padding: '2px 8px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <AlertCircle size={10} /> CADUCADA
                    </div>
                ) : isExpiringSoon ? (
                    <div style={{ background: '#f27f0d', color: '#000', fontSize: '10px', padding: '2px 8px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 'bold' }}>
                        <Clock size={10} /> RENOVAR PRONTO
                    </div>
                ) : data?.url ? (
                    <CheckCircle size={16} color="#4ade80" />
                ) : (
                    <Calendar size={16} color="rgba(255,255,255,0.3)" />
                )}
            </div>
            <p style={{ fontSize: '10px', opacity: 0.7, marginBottom: '16px' }}>{region}</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <div>
                        <p style={{ fontSize: '10px', opacity: 0.6 }}>Titular</p>
                        <p style={{ fontSize: '14px', fontWeight: '600' }}>ALBERTO</p>
                    </div>
                    <div>
                        <p style={{ fontSize: '10px', opacity: 0.6 }}>Fecha de Caducidad</p>
                        <input
                            type="date"
                            value={data?.expiryDate || ''}
                            onChange={(e) => onDateUpdate(id, e.target.value)}
                            style={{
                                background: 'rgba(255,255,255,0.1)',
                                border: 'none',
                                borderRadius: '4px',
                                color: '#fff',
                                fontSize: '12px',
                                padding: '4px'
                            }}
                        />
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', marginTop: '8px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '12px' }}>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        style={{ display: 'none' }}
                        accept="image/*,application/pdf"
                    />
                    <button
                        onClick={() => fileInputRef.current.click()}
                        disabled={isUploading}
                        style={{
                            flex: 1,
                            background: 'rgba(255,255,255,0.15)',
                            border: 'none',
                            borderRadius: '8px',
                            padding: '10px',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '8px',
                            cursor: 'pointer',
                            color: '#fff',
                            fontSize: '12px',
                            fontWeight: '600'
                        }}
                    >
                        {isUploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                        {data?.url ? 'Actualizar Archivo' : 'Subir Licencia'}
                    </button>

                    {data?.url && (
                        <a
                            href={data.url}
                            target="_blank"
                            rel="noreferrer"
                            style={{
                                flex: 1,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                fontSize: '12px',
                                color: '#000',
                                fontWeight: '600',
                                textDecoration: 'none',
                                background: '#fff',
                                padding: '10px',
                                borderRadius: '8px'
                            }}
                        >
                            <Eye size={16} /> Ver PDF
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};

const LicenseWallet = () => {
    const [licenses, setLicenses] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsub = onSnapshot(doc(db, 'user_data', 'alberto_licenses'), (doc) => {
            if (doc.exists()) {
                setLicenses(doc.data());
            }
            setLoading(false);
        });
        return () => unsub();
    }, []);

    const handleUpload = async (id, fileData) => {
        const docRef = doc(db, 'user_data', 'alberto_licenses');
        const currentData = licenses[id] || {};
        await setDoc(docRef, { [id]: { ...currentData, ...fileData } }, { merge: true });
    };

    const handleDateUpdate = async (id, expiryDate) => {
        const docRef = doc(db, 'user_data', 'alberto_licenses');
        const currentData = licenses[id] || {};
        await setDoc(docRef, { [id]: { ...currentData, expiryDate } }, { merge: true });
    };

    const cards = [
        { id: 'pesca_ext', title: 'LICENCIA DE PESCA', region: 'Extremadura', color: 'linear-gradient(135deg, #1a4b2e, #0f2c1b)' },
        { id: 'caza_ext', title: 'LICENCIA DE CAZA', region: 'Extremadura', color: 'linear-gradient(135deg, #4b1a1a, #2c0f0f)' },
        { id: 'pesca_and', title: 'LICENCIA DE PESCA', region: 'Andalucía', color: 'linear-gradient(135deg, #1a2e4b, #0f1b2c)' },
    ];

    if (loading) {
        return (
            <div className="main-content" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
                <Loader2 size={32} color="var(--primary-orange)" className="animate-spin" />
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="main-content"
        >
            <header style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '24px' }} className="serif">Mis Licencias</h1>
                <p style={{ color: 'var(--text-dim)', fontSize: '14px' }}>Documentación y Alertas</p>
            </header>

            <div style={{ paddingBottom: '120px', display: 'flex', flexDirection: 'column' }}>
                {cards.map((card) => (
                    <LicenseCard
                        key={card.id}
                        {...card}
                        data={licenses[card.id]}
                        onUpload={handleUpload}
                        onDateUpdate={handleDateUpdate}
                    />
                ))}
            </div>

            <div className="glass-card" style={{ marginTop: '20px', padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <AlertCircle size={20} color="var(--primary-orange)" />
                    <div>
                        <p style={{ fontSize: '14px', fontWeight: '600' }}>Sistema de Renovación</p>
                        <p style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Te avisaremos en naranja cuando queden 30 días.</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default LicenseWallet;
