
import React, { useState } from 'react';
import { WalletIcon, HeartIcon, SendIcon, ReceiveIcon, CloseIcon } from './icons';

interface WalletProps {
    balance: number;
    proofOfLoveScore: number;
    walletAddress: string;
    sendCoin: (to: string, amount: number) => Promise<{ success: boolean; message: string }>;
}

const SendModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    sendCoin: (to: string, amount: number) => Promise<{ success: boolean; message: string }>;
}> = ({ isOpen, onClose, sendCoin }) => {
    const [toAddress, setToAddress] = useState('');
    const [amount, setAmount] = useState('');
    const [isSending, setIsSending] = useState(false);
    const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

    const handleSend = async () => {
        const numericAmount = parseFloat(amount);
        if (!toAddress || isNaN(numericAmount)) {
            setFeedback({ type: 'error', message: 'Endereço e valor são obrigatórios.' });
            return;
        }
        setIsSending(true);
        setFeedback(null);
        const result = await sendCoin(toAddress, numericAmount);
        setIsSending(false);
        if (result.success) {
            setFeedback({ type: 'success', message: result.message });
            setTimeout(() => {
                onClose();
                setFeedback(null);
                setToAddress('');
                setAmount('');
            }, 2000);
        } else {
            setFeedback({ type: 'error', message: result.message });
        }
    };
    
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity">
            <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md m-4 transform transition-transform scale-100">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-text-primary">Enviar itaCOIN</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <CloseIcon className="h-6 w-6" />
                    </button>
                </div>
                <div>
                    <div className="mb-4">
                        <label htmlFor="toAddress" className="block text-sm font-medium text-text-secondary mb-1">Endereço de Destino</label>
                        <input type="text" id="toAddress" value={toAddress} onChange={(e) => setToAddress(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" placeholder="ita_..."/>
                    </div>
                    <div className="mb-6">
                        <label htmlFor="amount" className="block text-sm font-medium text-text-secondary mb-1">Valor (ITC)</label>
                        <input type="number" id="amount" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" placeholder="0.00"/>
                    </div>
                    <button onClick={handleSend} disabled={isSending} className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-800 transition-all disabled:bg-blue-300 flex items-center justify-center">
                        {isSending ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Enviando...
                            </>
                        ) : 'Confirmar Envio'}
                    </button>
                    {feedback && (
                        <p className={`mt-4 text-sm text-center ${feedback.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                            {feedback.message}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};


const Wallet: React.FC<WalletProps> = ({ balance, proofOfLoveScore, walletAddress, sendCoin }) => {
    const [isSendModalOpen, setIsSendModalOpen] = useState(false);

    return (
        <section id="carteira" className="py-20 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">Sua Carteira Digital: <span className="text-primary">itaWALLET</span></h2>
                    <p className="mt-4 text-lg text-text-secondary">
                        Gerencie seus fundos, envie pagamentos instantâneos e acompanhe sua reputação na rede, tudo em um só lugar.
                    </p>
                </div>
                <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary to-blue-800 rounded-2xl shadow-2xl p-8 text-white">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                        <div>
                            <div className="flex items-center space-x-2">
                                <WalletIcon className="h-8 w-8"/>
                                <h3 className="text-2xl font-bold">Saldo Total</h3>
                            </div>
                             <p className="text-5xl font-extrabold mt-2">{balance.toLocaleString('pt-BR', { style: 'currency', currency: 'ITC', minimumFractionDigits: 2 })} <span className="text-2xl font-semibold text-blue-200">ITC</span></p>
                        </div>
                        <div className="mt-6 md:mt-0 text-left md:text-right">
                            <div className="flex items-center space-x-2">
                                <HeartIcon className="h-6 w-6 text-accent"/>
                                <h4 className="text-xl font-semibold">Proof-of-Love Score</h4>
                            </div>
                            <p className="text-4xl font-bold text-accent">{proofOfLoveScore}</p>
                        </div>
                    </div>

                    <div className="bg-black bg-opacity-20 p-4 rounded-lg mb-8">
                        <p className="text-sm text-blue-200 mb-1">Seu Endereço</p>
                        <p className="font-mono text-sm break-all">{walletAddress}</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button onClick={() => setIsSendModalOpen(true)} className="flex-1 bg-accent text-primary font-bold py-4 px-6 rounded-lg flex items-center justify-center space-x-2 hover:bg-amber-400 transition-transform transform hover:scale-105">
                            <SendIcon className="h-6 w-6"/>
                            <span>Enviar</span>
                        </button>
                        <button className="flex-1 bg-white bg-opacity-20 text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center space-x-2 hover:bg-opacity-30 transition-transform transform hover:scale-105">
                            <ReceiveIcon className="h-6 w-6"/>
                            <span>Receber</span>
                        </button>
                    </div>
                </div>
            </div>
            <SendModal isOpen={isSendModalOpen} onClose={() => setIsSendModalOpen(false)} sendCoin={sendCoin}/>
        </section>
    );
};

export default Wallet;
