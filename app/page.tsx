"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import GameCard from "./components/GameCard";
import BackgroundBlobs from "./components/BackgroundBlobs";

const GAMES = [
  {
    id: 1,
    title: "Cazador de Letras",
    description: "Encuentra la tecla correcta antes de que se acabe el tiempo.",
    icon: "🎹",
    color: "from-blue-400 to-cyan-300",
    shadow: "shadow-cyan-200",
    href: "/char",
    delay: 0.1
  },
  {
    id: 2,
    title: "Constructor de Palabras",
    description: "Ordena las letras voladoras para descubrir la palabra secreta.",
    icon: "🧩",
    color: "from-purple-400 to-pink-300",
    shadow: "shadow-pink-200",
    href: "/words", 
    delay: 0.2
  },
  {
    id: 3,
    title: "Próximamente...",
    description: "¡Estamos cocinando nuevos juegos divertidos!",
    icon: "🚀",
    color: "from-yellow-400 to-orange-300",
    shadow: "shadow-orange-200",
    href: "#",
    delay: 0.3,
    disabled: true
  }
];

const containerVariants : Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};


export default function Home() {
  return (
    <div className="min-h-screen bg-indigo-50 relative overflow-hidden font-sans">
      
      <BackgroundBlobs />

      <main className="relative z-10 container mx-auto px-4 py-12 md:py-20">
        
        <div className="text-center mb-16 space-y-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            style={{ willChange: "transform" }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="inline-block bg-white px-6 py-2 rounded-full shadow-sm text-indigo-500 font-bold tracking-wider uppercase mb-2"
          >
            Aprende Jugando 🎈
          </motion.div>
          
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-black text-slate-800 tracking-tight"
          >
            ¡Hora de <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">Divertirse!</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-500 max-w-2xl mx-auto"
          >
            Selecciona un juego para empezar tu aventura. ¡Aprender nunca fue tan genial!
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {GAMES.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </motion.div>

      </main>
      <footer className="relative z-10 text-center py-8 text-indigo-300 font-medium">
        Hecho con 💖 para Mateito y otros 
      </footer>
    </div>
  );
}
