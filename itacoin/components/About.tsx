
import React from 'react';
import { TimeIcon, ReputationIcon, SocialImpactIcon, CommunityIcon } from './icons';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100">
        <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-text-primary mb-2">{title}</h3>
        <p className="text-text-secondary">{children}</p>
    </div>
);

const About: React.FC = () => {
    return (
        <section id="sobre" className="py-20 sm:py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">O Consenso do Futuro: <span className="text-primary">Proof-of-Love</span></h2>
                    <p className="mt-4 text-lg text-text-secondary">
                        Nosso algoritmo inovador não se baseia em poder computacional, mas no valor gerado para a comunidade. A confiança é construída através de ações positivas e colaboração.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <FeatureCard icon={<TimeIcon className="h-6 w-6" />} title="Tempo de Contribuição">
                        Valorizamos a lealdade. Quanto mais tempo e participação na rede, maior sua influência e recompensas.
                    </FeatureCard>
                    <FeatureCard icon={<ReputationIcon className="h-6 w-6" />} title="Reputação Comercial">
                        Boas práticas de negócio, avaliações positivas e transações justas fortalecem sua reputação e validam sua credibilidade.
                    </FeatureCard>
                    <FeatureCard icon={<SocialImpactIcon className="h-6 w-6" />} title="Impacto Social">
                        Ações que beneficiam a comunidade, como geração de empregos ou iniciativas sustentáveis, são recompensadas na rede.
                    </FeatureCard>
                    <FeatureCard icon={<CommunityIcon className="h-6 w-6" />} title="Validação Comunitária">
                        Decisões e validações são feitas pela própria comunidade, garantindo um sistema democrático e transparente.
                    </FeatureCard>
                </div>
            </div>
        </section>
    );
};

export default About;
