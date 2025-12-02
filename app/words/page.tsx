"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, LayoutGroup } from "framer-motion";
import confetti from "canvas-confetti";

const LEVELS = [
  { id: 1, word: "SOL", icon: "☀️", color: "bg-yellow-100" },
  { id: 2, word: "LUNA", icon: "🌙", color: "bg-indigo-100" },
  { id: 3, word: "GATO", icon: "🐱", color: "bg-orange-100" },
  { id: 4, word: "ARBOL", icon: "🌳", color: "bg-green-100" },
  
  { id: 5, word: "MAMA", icon: "👩", color: "bg-pink-100" },
  { id: 6, word: "PAPA", icon: "👨", color: "bg-blue-100" },
  { id: 7, word: "BEBE", icon: "👶", color: "bg-rose-100" },
  { id: 8, word: "PIE", icon: "🦶", color: "bg-skin-100" },
  
  { id: 9, word: "PERRO", icon: "🐶", color: "bg-brown-100" },
  { id: 10, word: "OSO", icon: "🐻", color: "bg-amber-100" },
  { id: 11, word: "PEZ", icon: "🐠", color: "bg-cyan-100" },
  { id: 12, word: "AVE", icon: "🐦", color: "bg-sky-100" },
];

const generateLetterItems = (word: string) => {
  return word.split("").map((char, index) => ({
    id: `${char}-${index}-${Math.random()}`, 
    char: char.toUpperCase(),
  }));
};

const shuffle = (array: any[]) => [...array].sort(() => Math.random() - 0.5);

export default function WordBuilderGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const currentLevel = LEVELS[levelIndex];

  const [availableLetters, setAvailableLetters] = useState<any[]>([]);
  const [placedLetters, setPlacedLetters] = useState<(any | null)[]>([]);
  const [status, setStatus] = useState<"playing" | "correct" | "wrong" | "finished">("playing");

  useEffect(() => {
    const letters = generateLetterItems(currentLevel.word);
    setAvailableLetters(shuffle(letters));
    setPlacedLetters(new Array(letters.length).fill(null));
    setStatus("playing");
  }, [currentLevel]);

  const playSound = (type: "pop" | "error" | "win" | "delete") => {
    console.log("Sound:", type);
    if (typeof navigator !== "undefined" && navigator.vibrate) {
       if (type === "error") navigator.vibrate(200);
       else navigator.vibrate(30);
    }
  };

  const moveLetterUp = useCallback((letter: any) => {
    setPlacedLetters((prevPlaced) => {
      const firstEmptyIndex = prevPlaced.findIndex((l) => l === null);
      if (firstEmptyIndex === -1) return prevPlaced;

      const newPlaced = [...prevPlaced];
      newPlaced[firstEmptyIndex] = letter;
      
      setAvailableLetters((prevAvail) => prevAvail.filter((l) => l.id !== letter.id));
      
      playSound("pop");
      return newPlaced;
    });
  }, []);

  const moveLetterDown = useCallback((letter: any, index: number) => {
    setPlacedLetters((prevPlaced) => {
      const newPlaced = [...prevPlaced];
      newPlaced[index] = null;
      
      setAvailableLetters((prevAvail) => [...prevAvail, letter]);
      
      playSound("delete");
      return newPlaced;
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (status !== "playing") {
        if (e.key === "Enter" && status === "correct") {
        }
        return;
      }

      const key = e.key.toUpperCase();

      if (e.key === "Backspace") {
        let lastIndex = -1;
        for (let i = placedLetters.length - 1; i >= 0; i--) {
          if (placedLetters[i] !== null) {
            lastIndex = i;
            break;
          }
        }

        if (lastIndex !== -1) {
          const letterToRemove = placedLetters[lastIndex];
          if (letterToRemove) moveLetterDown(letterToRemove, lastIndex);
        }
        return;
      }

      const foundLetter = availableLetters.find((l) => l.char === key);

      if (foundLetter) {
        moveLetterUp(foundLetter);
      } 
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [availableLetters, placedLetters, status, moveLetterUp, moveLetterDown]);


  useEffect(() => {
    const isFull = placedLetters.every((l) => l !== null);
    if (isFull && status === "playing") {
      const formedWord = placedLetters.map((l) => l.char).join("");
      
      if (formedWord === currentLevel.word) {
        setStatus("correct");
        playSound("win");
        confetti({ origin: { y: 0.7 } });
        
        setTimeout(() => {
          if (levelIndex < LEVELS.length - 1) {
            setLevelIndex((prev) => prev + 1);
          } else {
            setStatus("finished");
          }
        }, 1500);

      } else {
        setStatus("wrong");
        playSound("error");
        setTimeout(() => setStatus("playing"), 500);
      }
    }
  }, [placedLetters, currentLevel.word, levelIndex, status]);

  if (status === "finished") {
     return (
        <div className="flex flex-col items-center justify-center h-screen bg-yellow-50">
            <h1 className="text-5xl font-bold text-yellow-600 mb-4">¡Juego Completado! 📚</h1>
            <button onClick={() => window.location.reload()} className="px-6 py-3 bg-yellow-500 text-white rounded-lg font-bold shadow-lg">Reiniciar</button>
        </div>
     )
  }

  return (
    <div className={`flex flex-col h-screen ${currentLevel.color} transition-colors duration-500 overflow-hidden select-none`}>
      <div className="flex-1 flex flex-col items-center justify-center pt-8">
        <h2 className="text-lg md:text-xl font-bold text-gray-500 uppercase tracking-widest mb-4">
          Arma la palabra
        </h2>
        
        <motion.div 
          key={currentLevel.id}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring" }}
          className="text-8xl md:text-9xl mb-8 drop-shadow-xl"
        >
          {currentLevel.icon}
        </motion.div>

        <LayoutGroup>
          <div className="flex justify-center gap-2 md:gap-4 mb-4">
            {placedLetters.map((letter, i) => (
              <div 
                key={i}
                className={`
                  w-14 h-14 md:w-20 md:h-20 rounded-xl border-4 border-dashed border-gray-400/50 bg-white/30
                  flex items-center justify-center relative transition-colors
                  ${status === "wrong" ? "border-red-400 bg-red-100" : ""}
                  ${status === "correct" ? "border-green-400 bg-green-100" : ""}
                `}
              >
                {letter && (
                  <LetterButton 
                    letter={letter} 
                    onClick={() => moveLetterDown(letter, i)}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="w-full mt-auto bg-white/40 backdrop-blur-xl rounded-t-[2.5rem] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] p-6 pb-10 md:pb-12">
              <div className="text-center text-gray-600 mb-4 font-medium text-sm md:text-base animate-pulse">
                  Toca las letras o usa tu teclado ⌨️
              </div>
              
              <div className="flex flex-wrap justify-center gap-2 md:gap-4 max-w-2xl mx-auto min-h-[5rem]">
                {availableLetters.map((letter) => (
                  <div key={letter.id} className="w-14 h-14 md:w-20 md:h-20"> 
                    <LetterButton 
                      letter={letter} 
                      onClick={() => moveLetterUp(letter)} 
                    />
                  </div>
                ))}
              </div>
          </div>
        </LayoutGroup>

      </div>
    </div>
  );
}

const LetterButton = ({ letter, onClick }: { letter: any, onClick: () => void }) => {
  return (
    <motion.button
      layoutId={letter.id}
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="w-14 h-14 md:w-20 md:h-20 bg-white rounded-xl shadow-[0_4px_0_#94a3b8] border-2 border-slate-100 flex items-center justify-center text-3xl md:text-5xl font-black text-slate-700 cursor-pointer active:translate-y-1 active:shadow-none transition-all"
    >
      {letter.char}
    </motion.button>
  );
};