"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import confetti from "canvas-confetti";


interface LevelItem {
  id: string;
  char: string;
  animal: string;
  color: string;
}

interface GameLevel {
  levelId: number;
  title: string;
  items: LevelItem[];
}

const GAME_DATA: GameLevel[] = [
  {
    levelId: 1,
    title: "Nivel 1: Las Vocales ⭐️",
    items: [
      { id: "1-A", char: "A", animal: "Avión", color: "bg-red-100" },
      { id: "1-E", char: "E", animal: "Elefante", color: "bg-blue-100" },
      { id: "1-I", char: "I", animal: "Iguana", color: "bg-green-100" },
      { id: "1-O", char: "O", animal: "Oso", color: "bg-yellow-100" },
      { id: "1-U", char: "U", animal: "Uva", color: "bg-purple-100" },
    ]
  },
  {
    levelId: 2,
    title: "Nivel 2: Consonantes Amigas 🚀",
    items: [
      { id: "2-M", char: "M", animal: "Mono", color: "bg-orange-100" },
      { id: "2-P", char: "P", animal: "Perro", color: "bg-teal-100" },
      { id: "2-S", char: "S", animal: "Sapo", color: "bg-indigo-100" },
      { id: "2-L", char: "L", animal: "León", color: "bg-pink-100" },
    ]
  },
  {
    levelId: 3,
    title: "Nivel 3: Nuevos Amigos 🦋",
    items: [
      { id: "3-T", char: "T", animal: "Tigre", color: "bg-amber-100" },
      { id: "3-N", char: "N", animal: "Nube", color: "bg-sky-100" },
      { id: "3-R", char: "R", animal: "Ratón", color: "bg-rose-100" },
      { id: "3-D", char: "D", animal: "Dedo", color: "bg-lime-100" },
    ]
  },
  {
    levelId: 4,
    title: "Nivel 4: Sonidos Divertidos 🎵",
    items: [
      { id: "4-B", char: "B", animal: "Barco", color: "bg-cyan-100" },
      { id: "4-V", char: "V", animal: "Vaca", color: "bg-emerald-100" },
      { id: "4-F", char: "F", animal: "Foca", color: "bg-violet-100" },
      { id: "4-J", char: "J", animal: "Jirafa", color: "bg-amber-100" },
    ]
  }
];

type GameStatus = "idle" | "correct" | "wrong";
type AppState = "playing" | "level_transition" | "game_finished";

const KEYBOARD_LAYOUT = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ñ"],
  ["Z", "X", "C", "V", "B", "N", "M"]
];

const cardVariants: Variants = {
  initial: { y: 100, opacity: 0, rotate: -10 },
  idle: { 
    y: 0, opacity: 1, rotate: 0, scale: 1,
    transition: { type: "spring", stiffness: 200 }
  },
  correct: {
    scale: [1, 1.2, 0.9, 1], 
    rotate: [0, 10, -10, 0],
    transition: { duration: 0.6 }
  },
  wrong: {
    x: [0, -20, 20, -20, 20, 0],
    transition: { duration: 0.4 }
  },
  exit: { 
    y: -100, opacity: 0, scale: 0.5, 
    transition: { duration: 0.3 }
  }
};

export default function KeyboardGame() {
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [status, setStatus] = useState<GameStatus>("idle");
  const [appState, setAppState] = useState<AppState>("playing");

  const currentLevel = GAME_DATA[currentLevelIndex];
  const currentItem = currentLevel.items[currentItemIndex];
  const isLastItem = currentItemIndex === currentLevel.items.length - 1;
  const isLastLevel = currentLevelIndex === GAME_DATA.length - 1;

  const playFeedback = (type: "success" | "error" | "levelup" | "win") => {
    console.log("Audio:", type);
    
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      if (type === "success") navigator.vibrate(50);
      if (type === "error") navigator.vibrate([50, 50, 50]);
      if (type === "levelup") navigator.vibrate(200);
    }
  };

  const handleInput = useCallback((char: string) => {
    if (appState !== "playing" || status === "correct") return;

    if (char === currentItem.char) {
      playFeedback("success");
      setStatus("correct");

      setTimeout(() => {
        if (isLastItem) {
          if (isLastLevel) {
            setAppState("game_finished");
          } else {
            playFeedback("levelup");
            setAppState("level_transition");
          }
        } else {
          setCurrentItemIndex((prev) => prev + 1);
          setStatus("idle");
        }
      }, 800);

    } else {
      playFeedback("error");
      setStatus("wrong");
      setTimeout(() => setStatus("idle"), 500);
    }
  }, [appState, status, currentItem, isLastItem, isLastLevel]);


  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        if (appState === "level_transition") handleNextLevel();
        if (appState === "game_finished") {
            window.location.reload();
            confetti();
            return;
        }
      }
      
      handleInput(e.key.toUpperCase());
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleInput, appState]);


  const handleNextLevel = () => {
    setCurrentLevelIndex((prev) => prev + 1);
    setCurrentItemIndex(0);
    setStatus("idle");
    setAppState("playing");
  };

if (appState === "game_finished") {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-yellow-50 px-4 text-center">
        <motion.div 
          initial={{ scale: 0 }} animate={{ scale: 1 }} 
        >
          <h1 className="text-5xl md:text-6xl font-black text-yellow-500 mb-4">¡Felicidades! 🏆</h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">Completaste todos los niveles.</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-8 py-3 bg-yellow-400 text-white rounded-xl font-bold text-xl shadow-lg hover:bg-yellow-500 transition transform active:scale-95"
          >
            Volver a empezar
          </button>
        </motion.div>
      </div>
    );
  }

  if (appState === "level_transition") {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-indigo-50 px-4 text-center">
        <motion.div 
          initial={{ y: 50, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }}
          className="bg-white p-8 md:p-10 rounded-3xl shadow-xl max-w-md w-full"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-indigo-600 mb-4">¡Nivel Completado!</h2>
          <p className="text-gray-500 mb-8 text-lg">¿Estás listo para el siguiente desafío?</p>
          
          <button 
            onClick={handleNextLevel}
            className="group w-full px-8 py-4 bg-indigo-500 text-white rounded-xl font-bold text-2xl shadow-lg hover:bg-indigo-600 hover:scale-[1.02] transition-all flex flex-col items-center justify-center gap-1"
          >
            <span>Siguiente Nivel ➡️</span>
            <span className="text-xs font-normal text-indigo-200 uppercase tracking-widest opacity-70 hidden md:block group-hover:opacity-100">
              Presiona Enter ↵
            </span>
          </button>
        </motion.div>
      </div>
    );
  }
  return (
    <div className={`flex flex-col h-screen transition-colors duration-500 ${currentItem.color} overflow-hidden`}>
      
      <div className="flex-1 flex flex-col items-center justify-center relative min-h-[50vh]">
        
        <div className="absolute top-4 md:top-10">
           <h2 className="text-xl md:text-3xl font-bold text-gray-700 bg-white/50 px-6 py-2 rounded-full backdrop-blur-sm shadow-sm">
            {currentLevel.title}
          </h2>
        </div>

        <div className="relative w-48 h-48 md:w-80 md:h-80 flex items-center justify-center mb-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentItem.id}
              variants={cardVariants}
              initial="initial"
              animate={status === "idle" ? "idle" : status}
              exit="exit"
              className="absolute w-40 h-40 md:w-64 md:h-64 bg-white rounded-[2rem] shadow-xl flex flex-col items-center justify-center border-b-[8px] md:border-b-[12px] border-black/5"
            >
              <span className="text-7xl md:text-9xl font-black text-gray-800 leading-none">
                {currentItem.char}
              </span>
              <motion.span 
                 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                 className="text-lg md:text-2xl text-gray-500 mt-2 font-bold uppercase tracking-widest"
              >
                {currentItem.animal}
              </motion.span>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex gap-2 md:gap-3 bg-white/40 p-2 md:p-3 rounded-full mt-4">
          {currentLevel.items.map((item, i) => (
             <motion.div
               key={item.id}
               animate={{
                 backgroundColor: i < currentItemIndex ? "#22c55e" : i === currentItemIndex ? "#3b82f6" : "#cbd5e1",
                 scale: i === currentItemIndex ? 1.3 : 1,
               }}
               className="w-3 h-3 md:w-4 md:h-4 rounded-full"
             />
           ))}
        </div>
      </div>

      <div className="bg-white/30 backdrop-blur-md p-2 pb-6 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] md:hidden z-10">
        <div className="flex flex-col gap-2 max-w-md mx-auto">
          {KEYBOARD_LAYOUT.map((row, rowIndex) => (
            <div key={rowIndex} className="flex justify-center gap-1.5">
              {row.map((char) => {
                const isActiveKey = char === currentItem.char && status === "correct";
                const isWrongKey = char !== currentItem.char && status === "wrong";

                return (
                  <button
                    key={char}
                    onPointerDown={(e) => {
                       e.preventDefault(); 
                       handleInput(char);
                    }}
                    className={`
                      h-12 w-8 sm:w-10 rounded-lg font-bold text-lg shadow-sm border-b-4 active:border-b-0 active:translate-y-1 transition-all
                      ${isActiveKey 
                        ? "bg-green-400 border-green-600 text-white" 
                        : "bg-white border-gray-200 text-gray-700 active:bg-gray-100"}
                    `}
                  >
                    {char}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="hidden md:block text-center pb-10 text-gray-500 animate-pulse">
        Presiona la tecla en tu teclado físico
      </div>

    </div>
  );
}