
import React from 'react';
import { Transaction } from '../types';

interface TransactionsProps {
    transactions: Transaction[];
    walletAddress: string;
}

const TransactionRow: React.FC<{ tx: Transaction; isSent: boolean }> = ({ tx, isSent }) => {
    const statusColor = tx.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800';

    return (
        <tr className="border-b border-gray-200 hover:bg-gray-50">
            <td className="p-4 font-mono text-sm text-text-secondary whitespace-nowrap">
                <span className="font-semibold text-primary">{tx.id.slice(0, 10)}...</span>
            </td>
            <td className="p-4 whitespace-nowrap">
                <div className={`inline-flex items-center text-lg font-bold ${isSent ? 'text-red-600' : 'text-green-600'}`}>
                    {isSent ? '-' : '+'} {tx.amount.toFixed(2)} <span className="text-sm font-medium text-text-secondary ml-1">ITC</span>
                </div>
            </td>
            <td className="p-4 font-mono text-sm text-text-secondary hidden md:table-cell">
                {isSent ? tx.to.slice(0, 15) : tx.from.slice(0, 15)}...
            </td>
            <td className="p-4 text-sm text-text-secondary hidden lg:table-cell">{tx.timestamp}</td>
            <td className="p-4 text-center">
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColor}`}>
                    {tx.status}
                </span>
            </td>
        </tr>
    );
};

const Transactions: React.FC<TransactionsProps> = ({ transactions, walletAddress }) => {
    return (
        <section id="transacoes" className="py-20 sm:py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">Histórico de Transações</h2>
                    <p className="mt-4 text-lg text-text-secondary">
                        Total transparência. Acompanhe todas as movimentações na rede em tempo real.
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
                    <div className="overflow-x-auto">
                         <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="p-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">ID da Transação</th>
                                    <th className="p-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Valor</th>
                                    <th className="p-4 text-xs font-semibold text-text-secondary uppercase tracking-wider hidden md:table-cell">Origem/Destino</th>
                                    <th className="p-4 text-xs font-semibold text-text-secondary uppercase tracking-wider hidden lg:table-cell">Data</th>
                                    <th className="p-4 text-xs font-semibold text-text-secondary uppercase tracking-wider text-center">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {transactions.map((tx) => (
                                    <TransactionRow key={tx.id} tx={tx} isSent={tx.from === walletAddress} />
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Transactions;
