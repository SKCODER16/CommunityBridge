const fs = require('fs');
const pathContent = fs.readFileSync('scratch_in.svg', 'utf8');
const dMatch = pathContent.match(/<path d="([^"]+)"/);
if (dMatch) {
  const d = dMatch[1];
  const comp = `import { motion } from 'framer-motion';

export default function IndiaMap() {
  return (
    <svg version="1.0" xmlns="http://www.w3.org/2000/svg"
     viewBox="0 0 1024 1024" preserveAspectRatio="xMidYMid meet"
     className="w-full h-full overflow-visible drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] dark:drop-shadow-[inset_0_0_20px_rgba(255,255,255,0.1)]"
    >
      <g transform="translate(0,1024) scale(0.1,-0.1)">
        <path d="${d}" 
          className="fill-slate-400/10 dark:fill-white/5 stroke-slate-400 dark:stroke-white/20"
          strokeWidth="15" strokeLinejoin="round" strokeLinecap="round"
          style={{ filter: 'drop-shadow(inset 0px 0px 10px rgba(255,255,255,0.2))' }}
        />
      </g>
    </svg>
  );
}`;
  fs.writeFileSync('client/src/components/IndiaMap.jsx', comp);
  console.log('Created IndiaMap.jsx');
}
