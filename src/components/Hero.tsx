import React from 'react';

const circuitPaths = [
  'M 8 24 L 22 24 L 22 38 L 40 38 L 40 22 L 62 22 L 62 36 L 88 36',
  'M 6 68 L 26 68 L 26 54 L 48 54 L 48 70 L 70 70 L 70 56 L 94 56',
  'M 50 10 L 50 30 L 62 30 L 62 46 L 50 46 L 50 64 L 38 64 L 38 82',
];

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero__circuit-overlay" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="signal-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(120, 236, 255, 0)" />
              <stop offset="35%" stopColor="rgba(174, 250, 255, 0.35)" />
              <stop offset="55%" stopColor="rgba(235, 255, 255, 0.95)" />
              <stop offset="78%" stopColor="rgba(153, 244, 255, 0.45)" />
              <stop offset="100%" stopColor="rgba(120, 236, 255, 0)" />
            </linearGradient>
            <linearGradient id="signal-halo-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(154, 244, 255, 0)" />
              <stop offset="50%" stopColor="rgba(199, 252, 255, 0.8)" />
              <stop offset="100%" stopColor="rgba(154, 244, 255, 0)" />
            </linearGradient>
          </defs>
          {circuitPaths.map((path, index) => (
            <g key={index}>
              <path d={path} className="circuit-path" />
              <path d={path} className="circuit-signal-halo" style={{ animationDelay: `${index * 0.45 + 0.2}s` }} />
              <path d={path} className="circuit-signal" style={{ animationDelay: `${index * 0.45}s` }} />
            </g>
          ))}
        </svg>
      </div>
      <div className="hero__overlay">
        <p className="hero__eyebrow">Portfolio interactif</p>
        <h1 className="hero__title">Sacha Trouvé</h1>
        <p className="hero__subtitle">Étudiant en 2ème année de BUT Informatique</p>
        <p className="hero__description">
          Passionné par la résolution de problèmes et la création d'applications performantes et élégantes. 
          Je suis intéressé par le développement logiciel et je suis toujours à la recherche de nouveaux défis à relever. 
          Ce portfolio présente quelques-uns des projets sur lesquels j'ai travaillé.
        </p>
      </div>
      <a className="hero__scroll-indicator" href="#projects" aria-label="Aller à la section des projets">
        <span>Scroller</span>
        <span className="hero__scroll-track" aria-hidden="true">
          <span className="hero__scroll-thumb" />
        </span>
      </a>
    </section>
  );
};

export default Hero;
