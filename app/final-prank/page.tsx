"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function FinalPrank() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(4);

  useEffect(() => {
    // Kick them back to the home page after the countdown finishes
    if (countdown === 0) {
      router.push("/");
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown, router]);

  return (
    <main className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold text-zinc-100 mb-8 font-mono tracking-tight">
          saalgirah murgii manaaye
          jungle ke sab saathii aaye..😐
        </h1>




        
        <p className="text-zinc-500 font-mono text-sm animate-pulse">
          CHAL NA KAAM KAR NA APNA 🥱😒 {countdown}...
        </p>
      </motion.div>
    </main>
  );
}