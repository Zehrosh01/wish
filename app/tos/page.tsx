// "use client";

// import { useState, useRef } from "react";
// import { motion } from "framer-motion";
// import { ScrollText, CheckCircle2, AlertTriangle } from "lucide-react";
// import Link from "next/link";

// export default function TermsOfService() {
//   const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);
//   const contentRef = useRef<HTMLDivElement>(null);

//   // This checks if the user has scrolled to the bottom of the text box
//   const handleScroll = () => {
//     if (contentRef.current) {
//       const { scrollTop, scrollHeight, clientHeight } = contentRef.current;
//       if (scrollTop + clientHeight >= scrollHeight - 20) {
//         setHasScrolledToBottom(true);
//       }
//     }
//   };

//   return (
//     <main className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4">
//       <motion.div 
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 shadow-2xl flex flex-col max-h-[85vh]"
//       >
//         <div className="flex items-center gap-4 mb-6 border-b border-zinc-800 pb-6">
//           <div className="bg-cyan-500/10 p-3 rounded-full">
//             <ScrollText className="w-8 h-8 text-cyan-400" />
//           </div>
//           <div>
//             <h1 className="text-2xl font-bold text-zinc-100">End User License Agreement</h1>
//             <p className="text-zinc-400 text-sm">BestFriendOS v26.0 - Mandatory Review</p>
//           </div>
//         </div>

//         <div className="mb-4 flex items-center gap-2 text-amber-500 bg-amber-500/10 p-3 rounded-lg text-sm font-medium">
//           <AlertTriangle className="w-5 h-5" />
//           <span>You must read the entire agreement before proceeding.</span>
//         </div>

//         {/* The Scrollable Text Box */}
//         <div 
//           ref={contentRef}
//           onScroll={handleScroll}
//           className="flex-1 overflow-y-auto bg-zinc-950 border border-zinc-800 rounded-xl p-6 text-zinc-400 space-y-6 text-sm leading-relaxed custom-scrollbar"
//         >
//           <h2 className="text-lg font-bold text-zinc-200">1. GENERAL PROVISIONS</h2>
//           <p>
//             By clicking "I Agree" below, the User acknowledges and accepts the terms of this friendship renewal. This contract is legally binding and irrevocable.
//           </p>

//           <h2 className="text-lg font-bold text-zinc-200">2. MANDATORY COMMUNICATION</h2>
//           <p>
//             Section 2.1: The User agrees to respond to all forwarded Instagram Reels, TikToks, and memes within a maximum window of 4 hours. A response consisting only of "lol" is deemed unacceptable for premium-tier memes.
//             <br /><br />
//             Section 2.2: The User must pretend to be shocked by gossip, even if the User has already heard said gossip from another source.
//           </p>

//           <h2 className="text-lg font-bold text-zinc-200">3. LIABILITY WAIVER</h2>
//           <p>
//             Section 3.1: The Developer (Me) takes absolutely zero responsibility for any terrible advice given during late-night phone calls. The User assumes all risks associated with actually listening to me.
//             <br /><br />
//             Section 3.2: The Developer is not liable for stealing French fries, even after explicitly stating, "No, I don't want anything, I'm not hungry."
//           </p>

//           <h2 className="text-lg font-bold text-zinc-200">4. SARCASM TOLERANCE</h2>
//           <p>
//             Section 4.1: The User must maintain a high tolerance for sarcasm, dry humor, and completely unprovoked roasting. 
//             <br /><br />
//             Section 4.2: In the event of an argument, the User agrees that I am right. Even when I am wrong, I am right.
//           </p>

//           <div className="h-32 flex items-end justify-center text-zinc-600 font-mono text-xs">
//             -- END OF AGREEMENT --
//           </div>
//         </div>

//         {/* The Action Buttons */}
//         <div className="mt-6 pt-6 border-t border-zinc-800 flex justify-between items-center">
//           <p className="text-sm text-zinc-500">
//             {hasScrolledToBottom ? "Verification complete." : "Awaiting scroll verification..."}
//           </p>
          
//           <Link 
//             href="/claim"
//             className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
//               hasScrolledToBottom 
//                 ? "bg-cyan-500 text-zinc-950 hover:bg-cyan-400 cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.3)]" 
//                 : "bg-zinc-800 text-zinc-600 cursor-not-allowed"
//             }`}
//             style={{ pointerEvents: hasScrolledToBottom ? "auto" : "none" }}
//           >
//             {hasScrolledToBottom && <CheckCircle2 className="w-5 h-5" />}
//             I Agree & Proceed
//           </Link>
//         </div>
//       </motion.div>
//     </main>
//   );
// }