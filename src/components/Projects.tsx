import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectModal from './ProjectModal';

const projectVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};

const projectsData = [
  {
    title: 'Simulateur de Double Pendule (C++ / SFML)',
    description: 'Simulation d\'un double pendule en C++ utilisant la librairie SFML, avec rendu configurable et traçage de trajectoire.',
    longDescription: 'Ce projet simule le comportement chaotique d\'un double pendule en C++ avec la librairie SFML. Il permet de configurer le rendu, les performances, le comportement de la simulation, les conditions initiales et le traçage de la trajectoire.',
    link: 'https://github.com/sachatrouve1/Double_Pendulum_Simulator',
  },
  {
    title: 'Pong (C++ / SFML)',
    description: 'Une version modernisée de Pong en C++ et SFML, avec une physique plus travaillée et un gameplay soigné.',
    longDescription: 'Ce projet reprend Pong en C++ avec SFML et met l\'accent sur le ressenti de jeu, la physique des rebonds et une présentation propre. Le projet est pensé comme une version plus aboutie du classique arcade.',
    link: 'https://github.com/sachatrouve1/Pong',
  },
  {
    title: 'Jeu de la vie (C++ / SFML)',
    description: 'Une version interactive du Jeu de la vie de Conway en C++ et SFML, avec un rendu plus vivant.',
    longDescription: 'Ce projet propose une simulation du Jeu de la vie de Conway en C++ avec SFML. L\'objectif est de rendre l\'automate cellulaire plus lisible et plus agréable à explorer grâce à un affichage travaillé.',
    link: 'https://github.com/sachatrouve1/Game-of-life',
  },
  {
    title: 'Linux - Hyprland',
    description: 'Expérimentations sur diverses distributions Linux (Debian, Arch, NixOS), pour un usage principal et quotidien. J\'ai pu également réaliser une entière configuration Hyprland. avec passion.',
    longDescription: 'Hyprladus est une configuration personnalisée pour l\'environnement de bureau Hyprland sur Arch Linux. Le thème est généré dynamiquement par Pywal en fonction du fond d\'écran. Le projet inclut un script d\'installation et de nombreux raccourcis pour la gestion des fenêtres, des applications et des médias.',
    link: 'https://github.com/sachatrouve1/Hyprladus',
    secondLink: 'https://github.com/sachatrouve1/NixConfig',
  },
  {
    title: 'Latice-Cotech (Jeu de plateau)',
    description: 'Un jeu de plateau développé en Java avec JavaFX où deux joueurs s\'affrontent en posant des tuiles pour marquer des points.',
    longDescription: 'Latice-Cotech est un jeu de plateau développé en Java avec JavaFX. Deux joueurs s\'affrontent en posant des tuiles sur un plateau pour marquer des points selon des règles spécifiques. Le projet inclut une interface graphique, une gestion de thèmes, un système de pioche, et un calcul automatique des scores.',
    link: 'https://github.com/edrigot/latice',
  },
  {
    title: 'Uniliste (Projet de groupe)',
    description: 'Un projet réalisé en équipe, autour d\'une application de numérisation de feuille d\'appel.',
    longDescription: 'Uniliste est un projet de groupe développé en collaboration avec d\'autres étudiants. Il s\'agit d\'une application orientée organisation et gestion, avec un travail partagé sur la structure, l\'interface et les fonctionnalités.',
    link: 'https://github.com/2ulian/uniliste',
  }
];

interface Project {
  title: string;
  description: string;
  longDescription: string;
  link: string;
  secondLink?: string;
}

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const openModal = (project: Project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <>
      <section id="projects" style={{ padding: '50px', textAlign: 'center', backgroundColor: '#1a1a1a', color: '#f0f0f0' }}>
        <h2>Mes Projets</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', marginTop: '30px' }}>
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              variants={projectVariants}
              initial="hidden"
              whileInView="visible"
              whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(0, 255, 255, 0.8)' }}
              onClick={() => openModal(project)}
              style={{
                border: '1px solid #00ffff', // Accent color
                padding: '20px',
                width: '300px',
                backgroundColor: '#0d0d0d',
                boxShadow: '0 0 10px rgba(0, 255, 255, 0.5)',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
      <ProjectModal project={selectedProject} onClose={closeModal} />
    </>
  );
};

export default Projects;
