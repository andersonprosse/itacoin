
import React from 'react';

const Hero: React.FC = () => {
    return (
        <section id="hero" className="relative bg-white py-20 sm:py-32 lg:py-40">
            <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,#fff,rgba(255,255,255,0))]"></div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-text-primary tracking-tight">
                    itaCOIN: A Moeda que Tecerá o Futuro de <span className="text-primary">Itabaianinha</span>.
                </h1>
                <p className="mt-6 max-w-3xl mx-auto text-lg sm:text-xl text-text-secondary">
                    Fortalecendo o ecossistema têxtil local com uma criptomoeda comunitária, segura e inovadora. Junte-se à revolução digital.
                </p>
                <div className="mt-10 flex justify-center gap-4">
                    <a href="#carteira" className="bg-primary text-white font-semibold px-8 py-3 rounded-full text-lg shadow-lg hover:bg-blue-800 transition-all transform hover:scale-105">
                        Comece a Usar
                    </a>
                    <a href="#sobre" className="bg-white text-primary font-semibold px-8 py-3 rounded-full text-lg shadow-lg ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition-all">
                        Saiba Mais
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
