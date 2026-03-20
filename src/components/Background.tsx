import { motion } from 'framer-motion';
import { useMemo } from 'react';

export function Background() {
  // Generate stable random values for positions to avoid hydration mismatches
  // (though since this goes directly to client, it's less of an issue, but good practice)
  const lines = useMemo(() => Array.from({ length: 8 }).map(() => ({
    width: Math.random() * 150 + 50,
    top: Math.random() * 100,
    left: Math.random() * 100,
    rotate: Math.random() * 360,
    duration: Math.random() * 15 + 15,
    delay: Math.random() * 5,
  })), []);

  const squares = useMemo(() => Array.from({ length: 7 }).map(() => ({
    size: Math.random() * 60 + 20,
    top: Math.random() * 100,
    left: Math.random() * 100,
    duration: Math.random() * 20 + 20,
    delay: Math.random() * 5,
  })), []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Subtle Grid Pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-30" 
        style={{
          backgroundImage: 'linear-gradient(to right, #10b981 1px, transparent 1px), linear-gradient(to bottom, #10b981 1px, transparent 1px)',
          backgroundSize: '2rem 2rem'
        }}
      />
      
      {/* Blurred glowing blobs for depth */}
      <motion.div
        className="absolute top-[10%] left-[15%] w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.2)_0%,transparent_60%)] rounded-full"
        animate={{
          x: [0, 30, 0],
          y: [0, 40, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-[20%] right-[10%] w-[40rem] h-[40rem] bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.15)_0%,transparent_60%)] rounded-full"
        animate={{
          x: [0, -50, 0],
          y: [0, -30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Floating floating lines ("riscos") */}
      {lines.map((line, i) => (
        <motion.div
          key={`line-${i}`}
          className="absolute bg-primary/20 rounded-full"
          style={{
            width: `${line.width}px`,
            height: '2px',
            top: `${line.top}%`,
            left: `${line.left}%`,
            rotate: `${line.rotate}deg`,
          }}
          animate={{
            x: [0, Math.random() * 100 - 50],
            y: [0, Math.random() * 100 - 50],
            opacity: [0.1, 0.5, 0.1],
          }}
          transition={{
            duration: line.duration,
            repeat: Infinity,
            ease: "linear",
            delay: line.delay
          }}
        />
      ))}

      {/* Floating squares ("quadrados") */}
      {squares.map((square, i) => (
        <motion.div
          key={`square-${i}`}
          className="absolute border border-primary/20 rounded-lg"
          style={{
            width: `${square.size}px`,
            height: `${square.size}px`,
            top: `${square.top}%`,
            left: `${square.left}%`,
          }}
          animate={{
            y: [0, Math.random() * 100 - 50],
            x: [0, Math.random() * 100 - 50],
            rotate: [0, 180, 360],
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{
            duration: square.duration,
            repeat: Infinity,
            ease: "linear",
            delay: square.delay
          }}
        />
      ))}

      {/* Overlay gradient to fade edges and soften the grid */}
      <div className="absolute inset-0 bg-dark/80 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_var(--tw-colors-dark)_100%)] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-dark/50 via-transparent to-dark/90 pointer-events-none" />
    </div>
  );
}
