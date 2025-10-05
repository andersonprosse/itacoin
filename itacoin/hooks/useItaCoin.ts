
import { useState, useCallback } from 'react';
import { Transaction } from '../types';

const INITIAL_BALANCE = 500.00;
const WALLET_ADDRESS = 'ita_1a7b9c2d8e3f4g5h6j7k8l';

const MOCK_TRANSACTIONS: Transaction[] = [
    { id: 'tx_003', from: 'ita_...h4j5k6l', to: WALLET_ADDRESS, amount: 75.50, timestamp: new Date(Date.now() - 86400000).toLocaleString('pt-BR'), status: 'Completed' },
    { id: 'tx_002', from: WALLET_ADDRESS, to: 'ita_...x1y2z3a4', amount: 120.00, timestamp: new Date(Date.now() - 172800000).toLocaleString('pt-BR'), status: 'Completed' },
    { id: 'tx_001', from: 'ita_...c2d3e4f5', to: WALLET_ADDRESS, amount: 350.00, timestamp: new Date(Date.now() - 259200000).toLocaleString('pt-BR'), status: 'Completed' },
];

export const useItaCoin = () => {
    const [balance, setBalance] = useState<number>(INITIAL_BALANCE);
    const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
    const [proofOfLoveScore, setProofOfLoveScore] = useState<number>(78);
    const [walletAddress] = useState<string>(WALLET_ADDRESS);

    const sendCoin = useCallback((to: string, amount: number): Promise<{ success: boolean; message: string }> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                if (amount <= 0) {
                    resolve({ success: false, message: 'O valor deve ser positivo.' });
                    return;
                }
                if (balance < amount) {
                    resolve({ success: false, message: 'Saldo insuficiente.' });
                    return;
                }

                const newTransaction: Transaction = {
                    id: `tx_${Math.random().toString(36).substring(2, 9)}`,
                    from: walletAddress,
                    to,
                    amount,
                    timestamp: new Date().toLocaleString('pt-BR'),
                    status: 'Completed',
                };

                setBalance(prevBalance => prevBalance - amount);
                setTransactions(prevTransactions => [newTransaction, ...prevTransactions]);
                setProofOfLoveScore(prevScore => Math.min(100, prevScore + 1));
                
                resolve({ success: true, message: 'Transação enviada com sucesso!' });
            }, 1000);
        });
    }, [balance, walletAddress]);

    return {
        balance,
        transactions,
        proofOfLoveScore,
        walletAddress,
        sendCoin,
    };
};
