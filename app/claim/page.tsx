// // "use client";

// // import { useState } from "react";
// // import { motion, AnimatePresence } from "framer-motion";
// // import { Gift, Laugh, Heart } from "lucide-react";

// // export default function ClaimGiftPrank() {
// //   const [position, setPosition] = useState({ x: 0, y: 0 });
// //   const [attempts, setAttempts] = useState(0);
// //   const [revealed, setRevealed] = useState(false);

// //   // The button runs away on hover!
// //   const handleHover = () => {
// //     // Only prank her 5 times so she doesn't actually get mad
// //     if (attempts < 5) {
// //       setPosition({
// //         x: Math.random() * 300 - 150, // Random X jump
// //         y: Math.random() * 300 - 150, // Random Y jump
// //       });
// //       setAttempts((prev) => prev + 1);
// //     }
// //   };

// //   return (
// //     <main className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4 overflow-hidden relative">
// //       <AnimatePresence mode="wait">
        
// //         {/* THE PRANK STATE */}
// //         {!revealed ? (
// //           <motion.div
// //             key="prank"
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0, scale: 0.9 }}
// //             className="text-center z-10"
// //           >
// //             <h1 className="text-3xl font-bold text-zinc-100 mb-4">
// //               Gift Transfer Initiated
// //             </h1>
// //             <p className="text-zinc-400 mb-12">
// //               Please click the button below to decrypt your final surprise.
// //             </p>

// //             <div className="relative w-full h-64 flex items-center justify-center">
// //               <motion.button
// //                 animate={{ x: position.x, y: position.y }}
// //                 transition={{ type: "spring", stiffness: 400, damping: 20 }}
// //                 onMouseEnter={handleHover}
// //                 onClick={() => setRevealed(true)}
// //                 className="flex items-center gap-2 bg-cyan-500 text-zinc-950 px-8 py-4 rounded-xl font-bold hover:bg-cyan-400 transition-colors shadow-[0_0_20px_rgba(6,182,212,0.3)]"
// //               >
// //                 <Gift className="w-5 h-5" />
// //                 {attempts >= 5 ? "Okay fine, click me." : "Claim Gift"}
// //               </motion.button>
// //             </div>

// //             {/* A subtle counter to let her know she's being messed with */}
// //             {attempts > 0 && attempts < 5 && (
// //               <p className="text-cyan-500/50 mt-8 text-sm">
// //                 Missed it! Try again...
// //               </p>
// //             )}
// //           </motion.div>
// //         ) : (
          
// //           /* THE REAL REVEAL STATE */
// //           <motion.div
// //             key="reveal"
// //             initial={{ opacity: 0, scale: 0.8 }}
// //             animate={{ opacity: 1, scale: 1 }}
// //             className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:p-12 shadow-2xl max-w-lg text-center z-10"
// //           >
// //             <Laugh className="w-16 h-16 text-cyan-500 mx-auto mb-6" />
// //             <h2 className="text-3xl font-bold text-zinc-100 mb-4">
// //               Okay, okay, I'm sorry! 😂
// //             </h2>
// //             <p className="text-zinc-300 leading-relaxed mb-8">
// //               I couldn't resist messing with you one last time. You've officially survived the escape room and the prank. 
// //               <br /><br />
// //               Here is your *actual* gift. Hope you have the best birthday ever!
// //             </p>
            
// //             {/* PUT HER ACTUAL GIFT LINK OR FINAL MESSAGE HERE */}
// // <a 
// //   href="/final-prank" 
// //   className="inline-flex items-center gap-3 bg-pink-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-pink-600 hover:-translate-y-1 transition-all shadow-[0_0_20px_rgba(236,72,153,0.3)]"
// // >
// //               <Heart className="w-5 h-5 text-red-500" />
// //               Open Real Gift
// //             </a>
// //           </motion.div>
// //         )}
// //       </AnimatePresence>
// //     </main>
// //   );
// // }

// "use client";

// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Gift, Laugh, Heart } from "lucide-react";

// export default function ClaimGiftPrank() {
//   const [position, setPosition] = useState({ x: 0, y: 0 });
//   const [attempts, setAttempts] = useState(0);
//   const [revealed, setRevealed] = useState(false);

//   // The button runs away on hover!
//   const handleHover = () => {
//     // Only prank her 5 times so she doesn't actually get mad
//     if (attempts < 5) {
//       setPosition({
//         x: Math.random() * 300 - 150, // Random X jump
//         y: Math.random() * 300 - 150, // Random Y jump
//       });
//       setAttempts((prev) => prev + 1);
//     }
//   };

//   return (
//     <main className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4 overflow-hidden relative">
//       <AnimatePresence mode="wait">
        
//         {/* THE PRANK STATE */}
//         {!revealed ? (
//           <motion.div
//             key="prank"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0, scale: 0.9 }}
//             className="text-center z-10"
//           >
//             <h1 className="text-3xl font-bold text-zinc-100 mb-4">
//               Gift Transfer Initiated
//             </h1>
//             <p className="text-zinc-400 mb-12">
//               Please click the button below to decrypt your final surprise.
//             </p>

//             <div className="relative w-full h-64 flex items-center justify-center">
//               <motion.button
//                 animate={{ x: position.x, y: position.y }}
//                 transition={{ type: "spring", stiffness: 400, damping: 20 }}
//                 onMouseEnter={handleHover}
//                 onClick={() => setRevealed(true)}
//                 className="flex items-center gap-2 bg-cyan-500 text-zinc-950 px-8 py-4 rounded-xl font-bold hover:bg-cyan-400 transition-colors shadow-[0_0_20px_rgba(6,182,212,0.3)]"
//               >
//                 <Gift className="w-5 h-5" />
//                 {attempts >= 5 ? "Okay fine, click me." : "Claim Gift"}
//               </motion.button>
//             </div>

//             {/* A subtle counter to let her know she's being messed with */}
//             {attempts > 0 && attempts < 5 && (
//               <p className="text-cyan-500/50 mt-8 text-sm">
//                 Missed it! Try again...
//               </p>
//             )}
//           </motion.div>
//         ) : (
          
//           /* THE REAL REVEAL STATE */
//           <motion.div
//             key="reveal"
//             initial={{ opacity: 0, scale: 0.8 }}
//             animate={{ opacity: 1, scale: 1 }}
//             className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:p-12 shadow-2xl max-w-lg text-center z-10"
//           >
//             <Laugh className="w-16 h-16 text-cyan-500 mx-auto mb-6" />
//             <h2 className="text-3xl font-bold text-zinc-100 mb-4">
//               Okay, okay, I'm sorry! 😂
//             </h2>
//             <p className="text-zinc-300 leading-relaxed mb-8">
//               I couldn't resist messing with you one last time. You've officially survived the escape room and the prank. 
//               <br /><br />
//               Here is your *actual* gift. Hope you have the best birthday ever!
//             </p>
            
//             {/* PUT HER ACTUAL GIFT LINK OR FINAL MESSAGE HERE */}
//             <a 
//               href="https://your-REAL-gift-link-here.com" 
//               target="_blank"
//               rel="noreferrer"
//               className="inline-flex items-center gap-3 bg-zinc-100 text-zinc-950 px-8 py-4 rounded-xl font-bold hover:scale-105 transition-transform"
//             >
//               <Heart className="w-5 h-5 text-red-500" />
//               Open Real Gift
//             </a>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </main>
//   );
// }




"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Gift, Heart } from "lucide-react";

// The paths to the images in your public folder
const photos = [
  "/n1.jpeg",
  "/n2.jpeg",
  "/n3.jpeg",
  "/n4.jpeg",
];

// Animation logic for the photos appearing one by one
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.5,
    },
  },
};

const photoVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.8 },
  show: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 12 }
  },
};

export default function ClaimGiftPrank() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [attempts, setAttempts] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const handleHover = () => {
    if (attempts < 5) {
      setPosition({
        x: Math.random() * 300 - 150,
        y: Math.random() * 300 - 150,
      });
      setAttempts((prev) => prev + 1);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4 overflow-x-hidden relative selection:bg-pink-500/30">
      
      {/* Soft pink ambient glow for the final page */}
      {revealed && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pink-900/10 blur-[150px] rounded-full pointer-events-none" 
        />
      )}

      <AnimatePresence mode="wait">
        
        {/* THE PRANK STATE */}
        {!revealed ? (
          <motion.div
            key="prank"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center z-10"
          >
            <h1 className="text-3xl font-bold text-zinc-100 mb-4">
              Gift Transfer Initiated
            </h1>
            <p className="text-zinc-400 mb-12">
              Please click the button below to decrypt your final surprise.
            </p>

            <div className="relative w-full h-64 flex items-center justify-center">
              <motion.button
                animate={{ x: position.x, y: position.y }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                onMouseEnter={handleHover}
                onTouchStart={handleHover}       // ADD THIS: For mobile (tapping)
                onClick={() => setRevealed(true)}
                className="flex items-center gap-2 bg-cyan-500 text-zinc-950 px-8 py-4 rounded-xl font-bold hover:bg-cyan-400 transition-colors shadow-[0_0_20px_rgba(6,182,212,0.3)]"
              >
                <Gift className="w-5 h-5" />
                {attempts >= 5 ? "Okay fine, click me." : "Claim Gift"}
              </motion.button>
            </div>
          </motion.div>
        ) : (
          
          /* THE BEAUTIFUL REVEAL STATE */
          <motion.div
            key="reveal"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-4xl z-10 grid md:grid-cols-2 gap-12 items-center py-12"
          >
            
            {/* Left Side: The Heartfelt Letter */}
            <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-8 backdrop-blur-sm">
              <Heart className="w-12 h-12 text-pink-500 mb-6 animate-pulse" />
              <h2 className="text-4xl font-bold text-zinc-100 mb-6">
                Happy Birthday! 🎂
              </h2>
              
              <div className="text-zinc-300 space-y-4 leading-relaxed text-lg">
                <p>
                  Okay, the jokes and pranks are officially over! 
                </p>
                <p>
                  I wanted to build this for you because you deserve something completely unique today. <br />
                  ye be-khudii ye labon kii hansii mubaarak ho
tumhen ye saalgirah kii KHushii mubaarak ho
..
                </p>
                <p>
                  Thank you for being you. Have the most amazing birthday ever.
                </p>
              </div>

              {/* Final real gift link */}
              <div className="mt-10">
<a 
  href="/final-prank" 
  className="inline-flex items-center gap-3 bg-pink-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-pink-600 hover:-translate-y-1 transition-all shadow-[0_0_20px_rgba(236,72,153,0.3)]"
>
                  <Gift className="w-5 h-5" />
                  Open Your Real Present
                </a>
              </div>
            </div>

            {/* Right Side: Animated Photo Gallery */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-2 gap-4 md:gap-6"
            >
              {photos.map((src, index) => (
                <motion.div
                  key={index}
                  variants={photoVariants}
                  // Give each photo a slightly random rotation for a "scattered" polaroid look
                  whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
                  style={{ 
                    rotate: index % 2 === 0 ? -3 : 4,
                    marginTop: index % 2 === 0 ? 0 : '2rem' // Staggers the grid vertically
                  }}
                  className="bg-zinc-100 p-2 md:p-3 pb-8 md:pb-10 rounded-lg shadow-2xl transition-transform duration-300 cursor-pointer"
                >
                  <div className="aspect-[4/5] relative overflow-hidden rounded bg-zinc-200">
                    {/* Standard HTML img tag for simplicity, though Next/Image is better for prod */}
                    <img 
                      src={src} 
                      alt={`Memory ${index + 1}`} 
                      className="object-cover w-full h-full"
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}