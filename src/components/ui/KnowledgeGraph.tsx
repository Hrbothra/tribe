import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Node {
  id: string;
  label: string;
  type: 'tribe' | 'event' | 'ruler' | 'food' | 'region';
  slug?: string;
  x: number;
  y: number;
}

interface LinkData {
  source: string;
  target: string;
}

interface KnowledgeGraphProps {
  nodes: Node[];
  links: LinkData[];
  width?: number;
  height?: number;
}

const KnowledgeGraph = ({ nodes, links, width = 800, height = 600 }: KnowledgeGraphProps) => {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const colors = {
    tribe: 'var(--color-accent)',
    event: 'var(--textSecondary)',
    ruler: '#E2E8F0',
    food: '#FBBF24',
    region: '#94A3B8'
  };

  const handleZoom = (e: React.WheelEvent) => {
    if (e.ctrlKey) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? 0.9 : 1.1;
      setZoom(prev => Math.min(Math.max(prev * delta, 0.5), 2));
    }
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full bg-black/20 rounded-2xl border border-white/5 overflow-hidden cursor-move"
      onWheel={handleZoom}
    >
      <motion.div
        animate={{ scale: zoom, x: pan.x, y: pan.y }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="w-full h-full flex items-center justify-center"
      >
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
          {/* Links */}
          {links.map((link) => {
            const source = nodes.find(n => n.id === link.source);
            const target = nodes.find(n => n.id === link.target);
            if (!source || !target) return null;
            return (
              <line
                key={`${link.source}-${link.target}`}
                x1={source.x} y1={source.y}
                x2={target.x} y2={target.y}
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
              />
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => (
            <g 
              key={node.id} 
              onMouseEnter={() => setActiveNode(node.id)}
              onMouseLeave={() => setActiveNode(null)}
              className="cursor-pointer"
            >
              <motion.circle
                cx={node.x} cy={node.y}
                r={activeNode === node.id ? 12 : 8}
                fill={colors[node.type] || '#fff'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="transition-all duration-300 shadow-lg"
              />
              <AnimatePresence>
                {(activeNode === node.id || node.type === 'tribe') && (
                  <motion.text
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    x={node.x} y={node.y + 20}
                    textAnchor="middle"
                    fill="white"
                    fontSize="10"
                    className="pointer-events-none uppercase tracking-widest font-bold"
                  >
                    {node.label}
                  </motion.text>
                )}
              </AnimatePresence>
            </g>
          ))}
        </svg>
      </motion.div>

      {/* UI Overlay */}
      <div className="absolute bottom-6 left-6 flex gap-2">
        <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.tribe }}></div>
          <span className="text-[10px] uppercase tracking-widest text-white/60">Tribe</span>
        </div>
        <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.event }}></div>
          <span className="text-[10px] uppercase tracking-widest text-white/60">History</span>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeGraph;
