
import React from 'react';
import { Validator } from '../types';

const MOCK_VALIDATORS: Validator[] = [
    { name: 'Malharia Confiança', logoUrl: 'https://picsum.photos/seed/malharia/100/100', uptime: 99.98 },
    { name: 'Têxtil Progresso', logoUrl: 'https://picsum.photos/seed/textil/100/100', uptime: 99.95 },
    { name: 'Fios do Agreste', logoUrl: 'https://picsum.photos/seed/fios/100/100', uptime: 99.99 },
    { name: 'Itabaianinha Tecidos', logoUrl: 'https://picsum.photos/seed/tecidos/100/100', uptime: 99.97 },
];

const ValidatorCard: React.FC<{ validator: Validator }> = ({ validator }) => (
    <div className="bg-white rounded-xl shadow-md p-6 flex items-center space-x-6 border border-gray-100 hover:shadow-lg transition-shadow">
        <img className="h-16 w-16 rounded-full object-cover" src={validator.logoUrl} alt={`Logo da ${validator.name}`} />
        <div>
            <h4 className="text-lg font-bold text-text-primary">{validator.name}</h4>
            <p className="text-sm text-text-secondary">Uptime: <span className="font-semibold text-green-600">{validator.uptime}%</span></p>
        </div>
    </div>
);


const Validators: React.FC = () => {
    return (
        <section id="comunidade" className="py-20 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">Comunidade de Validadores</h2>
                    <p className="mt-4 text-lg text-text-secondary">
                        A segurança e a confiança da rede são mantidas por empresas locais comprometidas com o desenvolvimento de Itabaianinha.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {MOCK_VALIDATORS.map(validator => (
                        <ValidatorCard key={validator.name} validator={validator} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Validators;
