import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useExperience } from '../../context/ExperienceContext';

export interface RulerNode {
  id: string;
  name: string;
  reign: string;
  image: { url_high: string } | string;
  description?: string;
  children?: RulerNode[];
}

interface FamilyTreeNodeProps {
  node: RulerNode;
  depth: number;
  isRoot?: boolean;
  isFirstChild?: boolean;
  isLastChild?: boolean;
}

const FamilyTreeNode = React.memo(({ node, depth, isRoot = false, isFirstChild = false, isLastChild = false }: FamilyTreeNodeProps) => {
  const { presentationMode, subStep } = useExperience();
  const [isExpanded, setIsExpanded] = useState(true);
  const [showPopup, setShowPopup] = useState(false);
  const hasChildren = node.children && node.children.length > 0;

  useEffect(() => {
    if (presentationMode) {
      setIsExpanded(depth < subStep);
    }
  }, [presentationMode, subStep, depth]);

  return (
    <div className="flex flex-col items-center relative">
      {!isRoot && <div className="w-[2px] h-8 bg-accent/30 z-0"></div>}
      {!isRoot && (
        <div 
          className="absolute top-0 h-[2px] bg-accent/30 z-0" 
          style={{
            left: isFirstChild ? '50%' : '0',
            right: isLastChild ? '50%' : '0',
            width: isFirstChild && isLastChild ? '0' : 'auto'
          }}
        ></div>
      )}

      <div className="relative z-10 my-4">
        <motion.div
          whileHover={{ scale: 1.05 }}
          animate={{ borderColor: showPopup ? 'var(--color-accent)' : 'rgba(255,255,255,0.1)' }}
          className={`w-20 h-20 md:w-24 md:h-24 rounded-full border border-white/10 cursor-pointer overflow-hidden shadow-2xl bg-bg-base flex items-center justify-center`}
          onClick={() => setShowPopup(true)}
        >
          <div className="w-full h-full flex items-center justify-center bg-accent/5 hover:bg-accent/10 transition-colors duration-500 text-accent font-light text-3xl uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>
            {node.name.substring(0, 1)}
          </div>
        </motion.div>
        
        <div className="text-center mt-3 max-w-[120px]">
          <h5 className="font-bold text-text-highlight text-[11px] md:text-sm leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>{node.name}</h5>
          <p className="text-[9px] md:text-[10px] text-accent tracking-widest uppercase mt-1">{node.reign}</p>
        </div>

        {/* Info Popup Card */}
        <AnimatePresence>
          {showPopup && (
            <>
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6"
                onClick={(e) => { e.stopPropagation(); setShowPopup(false); }}
              >
                <motion.div 
                  initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
                  className="bg-bg-section border border-accent/40 p-8 rounded-3xl max-w-sm w-full shadow-2xl relative"
                  onClick={e => e.stopPropagation()}
                >
                  <button onClick={() => setShowPopup(false)} className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors">
                    <X size={20} />
                  </button>
                  <div className="w-24 h-24 rounded-full border border-white/10 mx-auto mb-6 flex items-center justify-center bg-accent/5">
                    <span className="text-4xl text-accent font-light uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>
                      {node.name.substring(0, 1)}
                    </span>
                  </div>
                  <h4 className="text-2xl font-bold text-text-highlight text-center mb-1" style={{ fontFamily: 'var(--font-heading)' }}>{node.name}</h4>
                  <p className="text-accent text-center text-xs uppercase tracking-widest font-bold mb-6">{node.reign}</p>
                  <div className="w-12 h-1 bg-accent/30 mx-auto mb-6"></div>
                  <p className="text-text-secondary text-center leading-relaxed italic">
                    {node.description || 'A pivotal ruler whose reign left an indelible mark on the cultural and political landscape of the region.'}
                  </p>
                </motion.div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      {hasChildren && isExpanded && <div className="w-[2px] h-8 bg-accent/30 z-0"></div>}

      <AnimatePresence>
        {hasChildren && isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="flex justify-center items-start pt-0">
              {node.children!.map((child, index) => (
                <div key={child.id} className="relative px-2 md:px-6">
                  <FamilyTreeNode 
                    node={child} 
                    depth={depth + 1}
                    isFirstChild={index === 0}
                    isLastChild={index === node.children!.length - 1}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

const FamilyTree = ({ rootNode }: { rootNode: RulerNode }) => {
  return (
    <div className="w-full overflow-x-auto py-16 px-6 custom-scrollbar bg-black/10 rounded-xl border border-white/5">
      <div className="min-w-max flex justify-center pb-32 pt-16">
        <FamilyTreeNode node={rootNode} depth={0} isRoot={true} />
      </div>
    </div>
  );
};

export default FamilyTree;
