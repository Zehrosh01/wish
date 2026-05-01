"use client";

import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Unlock, ArrowRight, Gift, AlertCircle } from "lucide-react";
import Confetti from "react-confetti";
import { questions } from "../data/questions";

type GameState = "landing" | "playing" | "success";

export default function EscapeRoom() {
  const [gameState, setGameState] = useState<GameState>("landing");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [input, setInput] = useState("");
  const [isError, setIsError] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  // Prevent hydration mismatch and get window size for confetti
  useEffect(() => {
    setMounted(true);
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const currentQuestion = questions[currentIndex];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const normalizedInput = input.trim().toLowerCase();
    const isCorrect = currentQuestion.answer.some(
      (ans) => ans.toLowerCase() === normalizedInput
    );

    if (isCorrect) {
      setIsError(false);
      setInput("");
      setAttempts(0);
      
      if (currentIndex === questions.length - 1) {
        setGameState("success");
      } else {
        setCurrentIndex((prev) => prev + 1);
      }
    } else {
      setIsError(true);
      setAttempts((prev) => prev + 1);
      setInput("");
      // Reset error state to allow re-triggering the shake animation
      setTimeout(() => setIsError(false), 500);
    }
  };

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4 overflow-hidden relative selection:bg-cyan-500/30">
      
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-900/10 blur-[120px] rounded-full pointer-events-none" />

      <AnimatePresence mode="wait">
        
        {/* LANDING STATE */}
        {gameState === "landing" && (
          <motion.div
            key="landing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center text-center z-10"
          >
            <div className="bg-zinc-900/50 p-6 rounded-full border border-zinc-800 mb-8 shadow-[0_0_40px_rgba(6,182,212,0.1)]">
              <Lock className="w-12 h-12 text-cyan-400" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-100 mb-4">
              System Locked
            </h1>
            <p className="text-zinc-400 mb-8 max-w-sm">
              Authentication required. Only authorized personnel may access the encrypted payload.
            </p>
            <button
              onClick={() => setGameState("playing")}
              className="flex items-center gap-2 bg-zinc-100 text-zinc-950 px-8 py-3 rounded-full font-semibold hover:bg-cyan-400 transition-colors duration-300"
            >
              Begin Authentication
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        {/* CHALLENGE STATE */}
        {gameState === "playing" && (
          <motion.div
            key="playing"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="w-full max-w-lg z-10"
          >
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
              {/* Progress Bar */}
              <div className="absolute top-0 left-0 h-1 bg-zinc-800 w-full">
                <motion.div 
                  className="h-full bg-cyan-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentIndex / questions.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              <div className="flex items-center gap-3 mb-8 text-zinc-400 text-sm font-medium">
                <Lock className="w-4 h-4 text-cyan-500" />
                <span>Security Check {currentIndex + 1} of {questions.length}</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestion.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold text-zinc-100 mb-6 leading-snug">
                    {currentQuestion.question}
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <motion.div
                      animate={isError ? { x: [-10, 10, -10, 10, 0] } : {}}
                      transition={{ duration: 0.4 }}
                    >
                      <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Enter your answer..."
                        className={`w-full bg-zinc-950 border ${
                          isError ? "border-red-500 focus:ring-red-500/20" : "border-zinc-800 focus:border-cyan-500 focus:ring-cyan-500/20"
                        } rounded-xl px-4 py-4 text-zinc-100 placeholder:text-zinc-600 outline-none transition-all focus:ring-4`}
                        autoFocus
                      />
                    </motion.div>

                    <div className="flex items-center justify-between h-8">
                      {attempts >= 2 && currentQuestion.hint ? (
                        <motion.p 
                          initial={{ opacity: 0 }} 
                          animate={{ opacity: 1 }} 
                          className="text-sm text-cyan-400 flex items-center gap-1.5"
                        >
                          <AlertCircle className="w-4 h-4" />
                          Hint: {currentQuestion.hint}
                        </motion.p>
                      ) : (
                        <div /> 
                      )}
                      
                      <button
                        type="submit"
                        disabled={!input.trim()}
                        className="bg-cyan-500 text-zinc-950 px-6 py-2 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-cyan-400 transition-colors"
                      >
                        Submit
                      </button>
                    </div>
                  </form>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* SUCCESS STATE */}
        {gameState === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl z-10 text-center"
          >
            <Confetti
              width={windowSize.width}
              height={windowSize.height}
              recycle={false}
              numberOfPieces={500}
              colors={['#06b6d4', '#3b82f6', '#f4f4f5', '#a1a1aa']}
            />
            
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="mx-auto w-20 h-20 bg-cyan-500/10 rounded-full flex items-center justify-center mb-6"
              >
                <Unlock className="w-10 h-10 text-cyan-400" />
              </motion.div>

              <h1 className="text-4xl font-bold text-zinc-100 mb-6">
                Happy Birthday! 🎉
              </h1>
              
              <div className="text-zinc-300 text-lg leading-relaxed mb-8 space-y-4 text-left">
                <p>
                  You successfully bypassed the security protocols. 
                </p>
                <p>
                  I wanted to build something completely unique to celebrate you today. [hasiin chehre kii taabindagii mubaarak ho
tujhe ye saal-girah kii KHushii mubaarak ho
..]
                </p>
                <p>
                  Hope you have the most amazing day!
                </p>
              </div>

              <div className="border-t border-zinc-800 pt-8 mt-8">
                <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-4">
                  Payload Unlocked
                </p>
                <a 
                  href="/claim" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 bg-zinc-100 text-zinc-950 px-8 py-4 rounded-xl font-bold hover:scale-105 transition-transform"
                >
                  <Gift className="w-5 h-5" />
                  Claim Your Gift
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}