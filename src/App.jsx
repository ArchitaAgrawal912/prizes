import React from 'react';
import { motion } from 'framer-motion';

const PRIZES = [
  { name: "Navan AI", link: "https://sam.navan.ai" },
  { name: "n8n", link: "https://n8n.notion.site/voucher-code" },
  { name: ".xyz", link: "https://gen.xyz/files" },
  { name: "Stockedge", link: "https://www.elearnmarkets.com/courses/display/stock-investing-made-easy" },
  { name: "CodeCrafters Track", link: "https://codecrafters.io/" },
  { name: "InsForge", link: "https://electrothon-8.devfolio.co/prizes" },
  { name: "Interview Cake", link: "https://electrothon-8.devfolio.co/prizes" },
  { name: "Balsamiq", USECODE: "ELECTROTHON8" },
];

const PrizeItem = ({ name, link, USECODE, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    className="flex items-center justify-between p-4 bg-white/5 border border-purple-500/20 rounded-2xl hover:bg-white/10 hover:border-purple-400/50 transition-all group"
  >
    <div className="flex flex-col">
      <span className="text-purple-100 font-semibold text-lg md:text-xl tracking-tight">
        {name}
      </span>
      {USECODE && (
        <span className="text-[10px] text-pink-400 font-bold uppercase tracking-widest mt-1">
           Code Available
        </span>
      )}
    </div>
    
    {USECODE ? (
      <div className="flex flex-col items-end">
        <div className="px-4 py-2 bg-purple-900/40 border border-dashed border-purple-400/50 rounded-xl group-hover:border-purple-300 transition-colors">
          <span className="text-white font-mono font-bold text-sm md:text-base tracking-widest selection:bg-pink-500">
            {USECODE}
          </span>
        </div>
      </div>
    ) : (
      <a 
        href={link} 
        target="_blank" 
        rel="noopener noreferrer"
        className="cursor-pointer"
      >
        <button className="px-5 py-2.5 bg-purple-600 hover:bg-pink-600 text-white text-sm font-bold uppercase rounded-xl shadow-[0_4px_0_rgb(88,28,135)] active:translate-y-1 active:shadow-none transition-all">
          Redeem Now
        </button>
      </a>
    )}
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#0d0221] flex items-center justify-center p-4 relative overflow-x-hidden">
      
      {/* --- SPEC LOGO --- */}
      <div className="absolute top-6 left-6 md:top-10 md:left-10 z-50">
        <img 
          src="/LOGOS/speclogo.png" 
          alt="SPEC Logo" 
          className="h-10 md:h-16 w-auto object-contain filter drop-shadow-[0_0_12px_rgba(168,85,247,0.5)]"
        />
      </div>

      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-600/20 blur-[100px] rounded-full" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-pink-600/10 blur-[100px] rounded-full" />
      </div>

      <main className="relative z-10 w-full max-w-2xl bg-white/5 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl">
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3 italic tracking-tight">
            CLAIM YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">PRIZES</span>
          </h1>
          <p className="text-purple-300/60 text-[10px] md:text-xs uppercase tracking-[0.4em] font-bold">
            Electrothon 8.0 Rewards Portal
          </p>
        </header>

        <div className="space-y-4">
          {PRIZES.map((prize, idx) => (
            <PrizeItem 
              key={idx} 
              name={prize.name} 
              link={prize.link} 
              USECODE={prize.USECODE}
              index={idx} 
            />
          ))}
        </div>

        <footer className="mt-12 text-center">
          <p className="text-purple-400/30 text-[10px] uppercase font-black tracking-widest">
            Powered by SPEC NITH
          </p>
        </footer>
      </main>
    </div>
  );
}