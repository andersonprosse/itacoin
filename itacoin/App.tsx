
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Wallet from './components/Wallet';
import Transactions from './components/Transactions';
import Validators from './components/Validators';
import Footer from './components/Footer';
import { useItaCoin } from './hooks/useItaCoin';

const App: React.FC = () => {
    const { balance, transactions, proofOfLoveScore, walletAddress, sendCoin } = useItaCoin();

    return (
        <div className="min-h-screen bg-background font-sans text-text-primary">
            <Header />
            <main>
                <Hero />
                <About />
                <Wallet 
                    balance={balance} 
                    proofOfLoveScore={proofOfLoveScore} 
                    walletAddress={walletAddress}
                    sendCoin={sendCoin}
                />
                <Transactions transactions={transactions} walletAddress={walletAddress} />
                <Validators />
            </main>
            <Footer />
        </div>
    );
};

export default App;
