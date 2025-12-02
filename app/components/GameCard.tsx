import { motion, Variants } from "framer-motion";
import Link from "next/link";

const cardVariants : Variants = {
  hidden: { y: 50, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { type: "spring", stiffness: 100 }
  }
};


export default function GameCard({ game }: { game: any }) {
  const CardContent = (
    <motion.div
      variants={cardVariants}
      whileHover={!game.disabled ? { y: -10, scale: 1.02 } : {}}
      whileTap={!game.disabled ? { scale: 0.95 } : {}}
      className={`
        relative h-full p-8 rounded-[2.5rem] bg-gradient-to-br ${game.color} 
        text-white shadow-xl ${game.shadow} 
        flex flex-col items-center text-center group cursor-pointer
        border-4 border-white/20
      `}
    >
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="text-7xl mb-6 bg-white/20 p-6 rounded-full backdrop-blur-sm"
      >
        {game.icon}
      </motion.div>

      <h3 className="text-3xl font-black mb-3 drop-shadow-md">
        {game.title}
      </h3>
      
      <p className="text-white/90 font-medium text-lg leading-relaxed mb-8">
        {game.description}
      </p>

      <div className={`
        mt-auto px-8 py-3 bg-white text-gray-800 rounded-xl font-bold text-lg shadow-lg 
        transition-transform group-hover:scale-110 
        ${game.disabled ? "opacity-50 cursor-not-allowed" : ""}
      `}>
        {game.disabled ? "Pronto..." : "¡Jugar Ahora! ▶"}
      </div>
    </motion.div>
  );

  if (game.disabled) {
    return CardContent;
  }

  return (
    <Link href={game.href} className="block h-full">
      {CardContent}
    </Link>
  );
}
