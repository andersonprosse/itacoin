
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <a href="#hero" className="flex items-center space-x-2">
                            <span className="text-3xl font-extrabold text-primary">itaCOIN</span>
                            <span className="text-xs font-semibold text-accent bg-accent/20 px-2 py-1 rounded-full">BETA</span>
                        </a>
                    </div>
                    <nav className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            <a href="#sobre" className="text-text-secondary hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Sobre</a>
                            <a href="#carteira" className="text-text-secondary hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Carteira</a>
                            <a href="#transacoes" className="text-text-secondary hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Transações</a>
                            <a href="#comunidade" className="text-text-secondary hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Comunidade</a>
                        </div>
                    </nav>
                     <div className="hidden md:block">
                         <a href="#carteira" className="bg-primary hover:bg-blue-800 text-white font-bold py-2 px-4 rounded-full transition-transform transform hover:scale-105">
                            Acessar Carteira
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
