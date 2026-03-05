import React from 'react';
import { Home, PlusSquare, Wallet, User } from 'lucide-react';

const BottomNav = ({ activeTab, setActiveTab }) => {
    const tabs = [
        { id: 'home', label: 'Inicio', icon: Home },
        { id: 'add', label: 'Añadir', icon: PlusSquare },
        { id: 'licenses', label: 'Licencias', icon: Wallet },
        { id: 'profile', label: 'Perfil', icon: User },
    ];

    return (
        <nav className="bottom-nav">
            {tabs.map((tab) => (
                <a
                    key={tab.id}
                    href="#"
                    className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={(e) => {
                        e.preventDefault();
                        setActiveTab(tab.id);
                    }}
                >
                    <div className="nav-item-icon-wrapper">
                        <tab.icon size={24} />
                    </div>
                    <span>{tab.label}</span>
                </a>
            ))}
        </nav>
    );
};

export default BottomNav;
