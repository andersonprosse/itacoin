
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-white border-t border-gray-200">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                    <p className="text-sm text-text-secondary">
                        &copy; {new Date().getFullYear()} itaCOIN. Todos os direitos reservados.
                    </p>
                    <div className="flex items-center space-x-2 mt-4 md:mt-0">
                        <span className="text-xl font-bold text-primary">itaCOIN</span>
                        <span className="text-xs font-semibold text-accent">| O Futuro é Local</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
